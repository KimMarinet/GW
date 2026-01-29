import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(req: NextRequest) {
    try {
        const refreshToken = req.cookies.get('refreshToken')?.value;

        if (refreshToken) {
            // DB에서 토큰 만료 처리 (선택사항, 보통 삭제하거나 revoked 플래그)
            // 여기서는 revoked 플래그가 없으면 그냥 삭제하거나 무시할수도 있지만
            // 스키마에 revoked가 있으므로 활용
            await prisma.refreshToken.updateMany({
                where: { token: refreshToken },
                data: { revoked: true },
            });
        }

        const response = NextResponse.json(
            { message: '로그아웃 성공' },
            { status: 200 }
        );

        // 쿠키 삭제
        response.cookies.delete('accessToken');
        response.cookies.delete('refreshToken');

        return response;

    } catch (error) {
        console.error('Logout error:', error);
        return NextResponse.json(
            { message: '서버 에러가 발생했습니다.' },
            { status: 500 }
        );
    }
}
