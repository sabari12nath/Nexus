import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// List of paths that don't require authentication
const publicPaths = ['/login', '/register', '/forgot-password', '/reset-password'];

export default function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Redirect auth pages to the dashboard while dummy auto-login is active
  if (publicPaths.some((publicPath) => path.startsWith(publicPath))) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

// Configure paths that this middleware will run on
export const config = {
  matcher: [
    /*
     * Match all paths except:
     * 1. /api routes
     * 2. /_next (Next.js internals)
     * 3. /_static (inside /public)
     * 4. /_vercel (Vercel internals)
     * 5. All static files (e.g. favicon.ico, images, etc.)
     */
    '/((?!api|_next|_static|_vercel|[\\w-]+\\.\\w+).*)',
  ],
};