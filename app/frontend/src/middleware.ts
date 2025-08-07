import { MiddlewareConfig, NextRequest, NextResponse } from "next/server";

const publicRoutes = [
  { path: /^\/signin$/gm, whenAuthenticated: 'redirect' },
  { path: /^\/$/gm, whenAuthenticated: 'next' },
  { path: /^\/produto\//gm, whenAuthenticated: 'next' },

] as const;

const REDIRECT_WHEN_NOT_LOGGED_IN = '/signin';

function parseJwt(token: string | null) {
  if (!token)
    return false;

  return JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
}

function validJwt(token: string | null) {
  if (!token)
    return false;

  const dataToken: any = parseJwt(token);
  if ((1000 * dataToken?.exp) < (new Date()).getTime())
    return false;
  return true;
}

export function middleware(request: NextRequest) {

  const path = request.nextUrl.pathname;
  const pubRoute = publicRoutes.find(route => route.path.test(path));
  const authToken = request.cookies.get('token')?.value;

  if (!authToken && pubRoute) {
    return NextResponse.next();
  }

  if (!authToken && !pubRoute) {
    let redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = REDIRECT_WHEN_NOT_LOGGED_IN;
    return NextResponse.redirect(redirectUrl);
  }


  if (authToken && pubRoute && pubRoute.whenAuthenticated === 'redirect') {
    let redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = '/';
    return NextResponse.redirect(redirectUrl);
  }

  if (authToken && !pubRoute) {
    if (validJwt(authToken)) {
      return NextResponse.next();
    }
    let redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = REDIRECT_WHEN_NOT_LOGGED_IN;
    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next();
}

export const config: MiddlewareConfig = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ]
}
