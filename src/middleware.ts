import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const pathname = request.nextUrl.pathname;

  const publicPaths = ['/login', '/signup', '/reset-password'];

  const isAuth = !!token;
  const isPublicPath = publicPaths.includes(pathname);

  if (isAuth && isPublicPath) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  if (!isAuth && !isPublicPath) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/dashboard/:path*', '/notes/:path*', '/login', '/signup', '/reset-password'],
};
