import { GoogleAnalytics } from "@next/third-parties/google";

/** GA4 só quando `NEXT_PUBLIC_GA_MEASUREMENT_ID` está definido na Vercel. */
export function SiteAnalytics() {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (!id) return null;
  return <GoogleAnalytics gaId={id} />;
}