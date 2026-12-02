import { NextResponse, type NextRequest } from "next/server";

// Visitors in these countries get their version of the home page; everyone else gets the UK one.
const byCountry: Record<string, "ca" | "us"> = { CA: "ca", US: "us" };
const REGION_COOKIE = "region";
// Read by the page (components/case-study/HireMe.tsx), so pre-rendered case studies can show the visitor's
// availability line and CV. Not a choice like REGION_COOKIE: just where they seem to be, refreshed each visit.
const GEO_COOKIE = "geo";
// Set by the EN/FR switch (components/LanguageSwitch.tsx); must match LANG_COOKIE in lib/i18n.ts
const LANG_COOKIE = "lang";

/**
 * Send someone to French only when they chose it with the EN/FR switch (or the offer bar).
 * The browser's language is never enough: the French is a translation, and a wrong guess
 * (for example a bilingual visitor whose browser lists French first) shows them the wrong site.
 * Visitors whose browser prefers French are offered it instead (components/LanguageOffer.tsx).
 */
function wantsFrench(req: NextRequest) {
  return req.cookies.get(LANG_COOKIE)?.value === "fr";
}

/** True when the visitor followed a link on this site, rather than typing the address or arriving from elsewhere. */
function fromThisSite(req: NextRequest) {
  const referer = req.headers.get("referer");
  try {
    return !!referer && new URL(referer).host === req.nextUrl.host;
  } catch {
    // malformed referer: treat as arriving from elsewhere
    return false;
  }
}

/** The region a visitor is shown: one they picked with /ca or /us, otherwise their location. */
function regionFor(req: NextRequest) {
  const chosen = req.cookies.get(REGION_COOKIE)?.value;
  if (chosen === "ca" || chosen === "us") return chosen;
  return byCountry[req.headers.get("x-vercel-ip-country") ?? ""] ?? "intl";
}

/** Case studies and articles are static, so they learn the region from a cookie the page can read. */
function withGeo(req: NextRequest, res: NextResponse) {
  return withGeoValue(req, res, regionFor(req));
}

function withGeoValue(req: NextRequest, res: NextResponse, region: string) {
  if (req.cookies.get(GEO_COOKIE)?.value !== region) {
    res.cookies.set(GEO_COOKIE, region, { path: "/", sameSite: "lax" });
  }
  return res;
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.includes("opengraph-image")) return NextResponse.next();

  const isFrench = pathname === "/fr" || pathname.startsWith("/fr/");
  if (!isFrench && wantsFrench(req)) {
    const url = req.nextUrl.clone();
    url.pathname = pathname === "/" ? "/fr" : `/fr${pathname}`;
    return NextResponse.redirect(url);
  }

  const prefix = isFrench ? "/fr" : "";
  const bare = isFrench ? pathname.slice(3) || "/" : pathname;

  // Opening /ca or /us directly picks that version for the rest of the visit, so links
  // back to the home page (nav, case studies) don't switch to the visitor's location.
  // A session cookie: it ends when the browser closes.
  if (bare === "/ca" || bare === "/us") {
    const res = NextResponse.next();
    res.cookies.set(REGION_COOKIE, bare.slice(1), { path: "/", sameSite: "lax" });
    res.cookies.set(GEO_COOKIE, bare.slice(1), { path: "/", sameSite: "lax" });
    return res;
  }

  if (bare === "/") {
    // The cookie only counts while browsing the site. Typing the address or arriving from a link
    // elsewhere goes by location again: browsers that restore sessions keep "session" cookies for weeks.
    const chosen = fromThisSite(req) ? req.cookies.get(REGION_COOKIE)?.value : undefined;
    const region =
      chosen === "ca" || chosen === "us" ? chosen : byCountry[req.headers.get("x-vercel-ip-country") ?? ""];
    // Canada gets a visible /ca address (and /fr/ca in French) so the page can be shared as it is seen.
    if (region === "ca") {
      const url = req.nextUrl.clone();
      url.pathname = `${prefix}/ca`;
      return NextResponse.redirect(url);
    }
    // Case studies opened next show the same version as this home page
    if (!region) return withGeoValue(req, NextResponse.next(), "intl");
    return withGeoValue(req, NextResponse.rewrite(new URL(`${prefix}/${region}`, req.url)), region);
  }

  return withGeo(req, NextResponse.next());
}

export const config = {
  matcher: ["/", "/ca", "/us", "/work/:path*", "/writing/:path*", "/fr", "/fr/:path*"],
};
