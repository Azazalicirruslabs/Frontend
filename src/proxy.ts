import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

function isTokenExpired(token: string) {
  try {
    const payload = JSON.parse(
      Buffer.from(token.split('.')[1], 'base64').toString(),
    );
    return payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
}

export default function proxy(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  const isAuthPage =
    pathname.startsWith('/auth/sign-in') ||
    pathname.startsWith('/auth/sign-up');

  const isDashboard = pathname.startsWith('/dashboard');

  // 🚫 No token OR expired token → block dashboard
  if (isDashboard) {
    if (!token || isTokenExpired(token)) {
      const loginUrl = new URL(
        '/auth/sign-in',
        request.url,
      );
      loginUrl.searchParams.set('redirect', pathname);

      const response = NextResponse.redirect(loginUrl);
      response.cookies.delete('token'); // cleanup
      return response;
    }
  }

  // 🔁 Already logged in → prevent auth pages
  if (token && !isTokenExpired(token) && isAuthPage) {
    return NextResponse.redirect(
      new URL('/dashboard', request.url),
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/auth/:path*'],
};
