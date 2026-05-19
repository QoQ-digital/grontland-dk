import createMiddleware from "next-intl/middleware";
import { routing } from "./src/i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Run on every public path except API, Payload admin, static assets and Next internals.
  matcher: ["/((?!admin|api|_next|_vercel|.*\\..*).*)"],
};
