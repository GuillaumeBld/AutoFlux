export { default } from "next-auth/middleware"

export const config = {
  matcher: ["/dashboard/:path*", "/api/jobs/:path*", "/api/files/:path*"],
}


