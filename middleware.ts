import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from '@/lib/auth';

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // 정적 파일 및 API 라우트 일부 예외 처리
    if (
        pathname.startsWith('/_next') ||
        pathname.startsWith('/static') ||
        pathname.startsWith('/favicon.ico') ||
        pathname.startsWith('/api/auth') // 로그인/로그아웃 등은 통과
    ) {
        return NextResponse.next();
    }

    const accessToken = request.cookies.get('accessToken')?.value;
    const verifiedPayload = accessToken ? await verifyToken(accessToken) : null;

    // 로그인 페이지 접근 시
    if (pathname === '/login') {
        if (verifiedPayload) {
            // 이미 로그인 된 상태라면 메인으로 리다이렉트
            return NextResponse.redirect(new URL('/', request.url));
        }
        return NextResponse.next();
    }

    // 그 외 보호된 라우트 접근 시
    if (!verifiedPayload) {
        // 토큰이 없거나 유효하지 않으면 로그인 페이지로 이동
        const url = request.nextUrl.clone();
        url.pathname = '/login';
        url.searchParams.set('callbackUrl', pathname); // 로그인 후 원래 페이지로 돌아오기 위함
        return NextResponse.redirect(url);
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes can have their own checks, but here we globally protect except auth)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
};
