import { NextResponse } from 'next/server';

export function middleware(request) {
  const token = request.cookies.get('token');

  // Protect "Add Item" route
  if (!token && request.nextUrl.pathname.startsWith('/items/add')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
}

export const config = {
  matcher: ['/items/add'],
};