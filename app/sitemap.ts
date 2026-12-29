export default function sitemap() {
  const site = process.env.SITE_URL || "https://recebegov.vercel.app"
  return ["/", "/privacidade", "/termos"].map(path => ({url:new URL(path,site).href}))
}
