import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { signAccessToken, verifyToken } from '@/lib/auth';

export async function POST(req: NextRequest) {
    try {
        const refreshToken = req.cookies.get('refreshToken')?.value;

        if (!refreshToken) {
            return NextResponse.json(
                { message: '인증되지 않았습니다.' },
                { status: 401 }
            );
        }

        // 토큰 검증
        const payload = await verifyToken(refreshToken);

        if (!payload) {
            return NextResponse.json(
                { message: '유효하지 않은 토큰입니다.' },
                { status: 401 }
            );
        }

        // DB에서 토큰 확인
        const dbToken = await prisma.refreshToken.findUnique({
            where: { token: refreshToken },
            include: { employee: true },
        });

        if (!dbToken || dbToken.revoked || new Date() > dbToken.expiresAt) {
            // 토큰 무효화 처리 등 추가 로직 가능
            return NextResponse.json(
                { message: '만료되거나 유효하지 않은 토큰입니다.' },
                { status: 401 }
            );
        }

        // 새로운 Access Token 발급
        const newPayload = {
            id: dbToken.employee.employee_id,
            name: dbToken.employee.name,
            login_id: dbToken.employee.login_id,
            dept_id: dbToken.employee.dept_id,
        };

        const accessToken = await signAccessToken(newPayload);

        const response = NextResponse.json(
            { message: '토큰 갱신 성공' },
            { status: 200 }
        );

        // 새 Access Token 쿠키 설정
        response.cookies.set('accessToken', accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 3 * 60 * 60, // 3시간
            path: '/',
        });

        return response;

    } catch (error) {
        console.error('Refresh error:', error);
        return NextResponse.json(
            { message: '서버 에러가 발생했습니다.' },
            { status: 500 }
        );
    }
}
