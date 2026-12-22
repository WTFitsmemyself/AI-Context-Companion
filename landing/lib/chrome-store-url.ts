const DEFAULT_STORE_URL =
  "https://chromewebstore.google.com/detail/ai-context-companion/dchpdeefnchcehnjjeggbamkmehhmahp";

export function getChromeStoreUrl(source: "website" | "uninstall"): string {
  const configured = process.env.NEXT_PUBLIC_CHROME_STORE_URL;
  const url = new URL(configured && URL.canParse(configured) ? configured : DEFAULT_STORE_URL);
  if (source === "uninstall" || !url.searchParams.has("utm_source")) {
    url.searchParams.set("utm_source", source);
  }
  return url.href;
}
