import { auth } from "./auth";

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};

const signInPath = "/api/auth/signin";
export default auth((req) => {
  if (!req.auth && req.nextUrl.pathname !== signInPath) {
    const newUrl = new URL(signInPath, req.nextUrl.origin);
    return Response.redirect(newUrl);
  }
});
