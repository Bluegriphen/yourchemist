export function getSiteUrl(): URL {
  const configuredUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://yourchemist.vercel.app";

  return new URL(configuredUrl);
}
