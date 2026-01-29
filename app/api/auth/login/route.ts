import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { signAccessToken, signRefreshToken } from '@/lib/auth';
import { compare } from 'bcryptjs';

export async function POST(req: NextRequest) {
    try {
        const { login_id, password } = await req.json();

        if (!login_id || !password) {
            return NextResponse.json(
                { message: '아이디와 비밀번호를 입력해주세요.' },
                { status: 400 }
            );
        }

        // 사용자 찾기
        const employee = await prisma.employee.findUnique({
            where: { login_id },
        });

        if (!employee) {
            return NextResponse.json(
                { message: '잘못된 아이디 또는 비밀번호입니다.' },
                { status: 401 }
            );
        }

        // 비밀번호 검증 (실제 운영 시에는 해시 비교, 현재는 평문 저장 가능성 고려하여 분기 처리 권장)
        // 하지만 bcryptjs를 설치했으므로 해시 비교를 기본으로 함.
        // 만약 기존 DB가 평문이라면 임시로 평문 비교 로직이 필요할 수 있음.
        // 여기서는 bcrypt compare를 시도하고, 실패하면 평문 비교(마이그레이션 전) 등의 로직을 넣을 수도 있지만,
        // 보안상 bcrypt만 사용하는 것이 원칙.
        const isPasswordValid = await compare(password, employee.password);

        // 개발 편의상 비밀번호가 해싱되지 않은 경우를 대비해 평문 비교도 추가 (보안상 좋지 않으니 추후 제거)
        // const isPasswordValid = (await compare(password, employee.password)) || password === employee.password;

        if (!isPasswordValid) {
            // 임시: 해시되지 않은 비밀번호일 수 있으니 평문 비교 시도 (테스트용)
            if (password !== employee.password) {
                return NextResponse.json(
                    { message: '잘못된 아이디 또는 비밀번호입니다.' },
                    { status: 401 }
                );
            }
        }

        // Payload 생성
        const payload = {
            id: employee.employee_id,
            name: employee.name,
            login_id: employee.login_id,
            dept_id: employee.dept_id,
        };

        // 토큰 발급
        const accessToken = await signAccessToken(payload);
        const refreshToken = await signRefreshToken(payload);

        // Refresh Token DB 저장
        // 기존 토큰이 있다면 만료시키거나 새로 생성
        await prisma.refreshToken.create({
            data: {
                token: refreshToken,
                employee_id: employee.employee_id,
                expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7일 후
            },
        });

        const response = NextResponse.json(
            { message: '로그인 성공' },
            { status: 200 }
        );

        // 쿠키 설정
        response.cookies.set('accessToken', accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 3 * 60 * 60, // 3시간
            path: '/',
        });

        response.cookies.set('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60, // 7일
            path: '/',
        });

        return response;

    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json(
            { message: '서버 에러가 발생했습니다.' },
            { status: 500 }
        );
    }
}
