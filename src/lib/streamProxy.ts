/**
 * Verified Live TV, sports, and wildlife stream hosts that omit CORS headers
 * (or require proxying from HTTPS pages because they use plain HTTP).
 * Routing these straight through /api/proxy-m3u8 avoids slow failed direct attempts.
 */
const NO_CORS_STREAM_HOSTS: readonly string[] = [
  "live-hls-apps-aje-fa.getaj.net", // Al Jazeera EN
  "af7a8b4e.wurl.com", // talkSPORT UK
  "bein-xtra-bein.amagi.tv", // beIN XTRA
  "95cedebd.wurl.com", // FIFA+ Live
  "r.il.cdn-redge.media", // Sport 5 / Sport 5+ / Live
  "amg01079-nbcuuk-amg01079c2-samsung-gb-1258.playouts.now.amagi.tv", // CNBC UK
  "d4whmvwm0rdvi.cloudfront.net", // NBC Sports NOW
  "dqga3jatxofgx.cloudfront.net", // WildEarth
  "a57e9c69976649b582a8d7604c00e69a.mediatailor.us-east-1.amazonaws.com", // Adventure Earth
  "eafbca58.wurl.com", // Curiosity NOW
  "amg00170-amg00170c4-samsung-gb-4232.playouts.now.amagi.tv", // Curiosity NOW alternate
  "bamusa-naturetime-emea-eng-rakuten.amagi.tv", // Serengeti & Savannah Kingdoms
  "jmp2.uk", // Pluto TV redirector (redirects to ipv4.pluto.tv with restricted CORS)
  "pluto.tv",
  "sportsgrid-tribal.amagi.tv", // SportsGrid Live 1080p (omits CORS header)
  "d3i6upqaqzosi1.cloudfront.net", // TG Junior Kids (omits CORS header)
  "zoomoo-samsungau.amagi.tv", // ZooMoo Animal Kids (omits CORS header)
  "moonbug-rokuus.amagi.tv", // Moonbug Kids 1080p (omits CORS header)
  "lds-timeline-rakuten.amagi.tv", // History Hit 1080p (omits CORS header)
  "appletree-mytimeuk-rakuten.amagi.tv", // MyTime Movie Network UK (omits CORS header)
  "appletree-mytimeau-samsung.amagi.tv", // MyTime Movie Network AU (omits CORS header)
  "bbstv.ug" // BBS TV Uganda (omits CORS header)
];

const NO_CORS_HOST_SET = new Set(NO_CORS_STREAM_HOSTS);
const NO_CORS_HOST_SUFFIXES: readonly string[] = [".pluto.tv"];

export function shouldAutoProxyStream(rawUrl: string): boolean {
  const trimmed = String(rawUrl || "").trim();
  if (!trimmed || !trimmed.startsWith("http")) return false;
  if (
    typeof window !== "undefined" &&
    window.location.protocol === "https:" &&
    trimmed.startsWith("http://")
  ) {
    return true;
  }
  try {
    const hostname = new URL(trimmed).hostname.toLowerCase();
    return (
      NO_CORS_HOST_SET.has(hostname) ||
      NO_CORS_HOST_SUFFIXES.some((suffix) => hostname.endsWith(suffix))
    );
  } catch {
    return false;
  }
}
