import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware((context, next) => {
  // Cloudflare Pages environment variables'larını process.env'ye kopyala
  // Bu sayede Keystatic GitHub OAuth kimlik doğrulaması çalışabilir.
  if (context.locals.runtime?.env) {
    globalThis.process = globalThis.process || {};
    globalThis.process.env = {
      ...globalThis.process.env,
      ...context.locals.runtime.env
    };
  }

  // Tek tip trailing-slash (slash'sız) 301 kalıcı yönlendirme standardı
  const { pathname, search } = context.url;
  const method = context.request.method;
  if (
    (method === "GET" || method === "HEAD") &&
    pathname.length > 1 &&
    pathname.endsWith("/") &&
    !pathname.startsWith("/api/") &&
    !pathname.startsWith("/keystatic")
  ) {
    const cleanPath = pathname.replace(/\/+$/, "") || "/";
    return context.redirect(`${cleanPath}${search}`, 301);
  }

  return next();
});
