import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // 🔥 Security: Block known bad bots / scrapers from stealing AI content
  const userAgent = request.headers.get('user-agent') || '';
  if (userAgent.includes('python-requests') || userAgent.includes('curl')) {
    return new NextResponse('Access Denied', { status: 403 });
  }

  // 🔥 Optimization: Add Cache-Control headers for marketplace static assets
  if (request.nextUrl.pathname.startsWith('/marketplace')) {
    const response = NextResponse.next();
    response.headers.set('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/marketplace/:path*', '/api/:path*'],
};
