export type DpadDirection = "up" | "down" | "left" | "right";

const SMART_TV_UA_REGEX =
  /SmartTV|SMART-TV|Smart-TV|Linux;\s*Tizen|Tizen|Web0S|webOS|NetCast|VIDAA|Hisense|BRAVIA|GoogleTV|Android TV|MIBOX|SHIELD|\bAFT[A-Z0-9]+\b|Silk\/|Roku|AppleTV|CrKey|Xbox|PlayStation|HbbTV|Viera|Philips|Opera TV|Aquos|TV Bro|BrowseHere|Foxxum|Seraphic|Sraf|Zeasn|WhaleTV|Whale OS|TitanOS|Cobalt|Leanback|PANASONIC|Sony|Toshiba|FireTV|KAIOS/i;

const TV_OPT_OUT_KEY = "arena_tv_opt_out";
const TV_FORCE_KEY = "arena_tv_force_mode";

export function hasTvForceMode(): boolean {
  try {
    if (typeof window !== "undefined" && typeof window.localStorage !== "undefined") {
      return window.localStorage.getItem(TV_FORCE_KEY) === "1";
    }
  } catch {
    // Ignore storage restrictions
  }
  return false;
}

export function setTvForceMode(force: boolean): void {
  try {
    if (typeof window !== "undefined" && typeof window.localStorage !== "undefined") {
      if (force) {
        window.localStorage.setItem(TV_FORCE_KEY, "1");
        if (typeof window.sessionStorage !== "undefined") {
          window.sessionStorage.removeItem(TV_OPT_OUT_KEY);
        }
      } else {
        window.localStorage.removeItem(TV_FORCE_KEY);
      }
    }
  } catch {
    // Ignore storage restrictions
  }
}

export function isSmartTvBrowser(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") return false;
  try {
    if (hasTvForceMode()) return true;
    const ua = navigator.userAgent || "";
    if (SMART_TV_UA_REGEX.test(ua)) return true;
    const navAny = navigator as any;
    const winAny = window as any;
    if (navAny.tizen || winAny.tizen || winAny.webOS || winAny.webOSSystem || winAny.PalmServiceBridge || winAny.__hisense__) {
      return true;
    }
    const maxTouch = navigator.maxTouchPoints || 0;
    if (/Android/i.test(ua) && !/Mobile/i.test(ua) && typeof window.innerWidth === "number" && window.innerWidth >= 900 && maxTouch === 0) {
      return true;
    }
    if (/Linux/i.test(ua) && !/Mobile/i.test(ua) && maxTouch === 0 && typeof window.screen !== "undefined" && window.screen.width >= 1280 && /TV|BRAVIA|AFT|SHIELD/i.test(ua)) {
      return true;
    }
  } catch {
    // Ignore restricted environment properties
  }
  return false;
}

export function isTvModeRequestedInUrl(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const params = new URLSearchParams(window.location.search);
    const role = (params.get("role") || "").toLowerCase();
    const tvFlag = (params.get("tv") || "").toLowerCase();
    const path = (window.location.pathname || "").toLowerCase();
    return role === "tv" || tvFlag === "1" || tvFlag === "true" || /^\/tv\/?$/.test(path);
  } catch {
    return false;
  }
}

export function hasTvOptOut(): boolean {
  try {
    if (typeof window !== "undefined" && typeof window.sessionStorage !== "undefined") {
      return window.sessionStorage.getItem(TV_OPT_OUT_KEY) === "1";
    }
  } catch {
    // Ignore storage restrictions
  }
  return false;
}

export function setTvOptOut(optOut: boolean): void {
  try {
    if (typeof window !== "undefined" && typeof window.sessionStorage !== "undefined") {
      if (optOut) {
        window.sessionStorage.setItem(TV_OPT_OUT_KEY, "1");
      } else {
        window.sessionStorage.removeItem(TV_OPT_OUT_KEY);
      }
    }
  } catch {
    // Ignore storage restrictions
  }
}

export function isTvBackKeyEvent(e: KeyboardEvent): boolean {
  const key = e.key || "";
  const code = e.keyCode || 0;
  if (key === "Escape" || key === "BrowserBack" || key === "GoBack" || key === "XF86Back") {
    return true;
  }
  // Samsung Tizen Return (10009), LG webOS Back (461)
  if (code === 10009 || code === 461) {
    return true;
  }
  if (key === "Backspace") {
    const active = document.activeElement as HTMLElement | null;
    const tag = active?.tagName?.toUpperCase() || "";
    const isTyping =
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      Boolean(active?.isContentEditable);
    return !isTyping;
  }
  return false;
}

function getFocusableTvElements(root: HTMLElement): HTMLElement[] {
  const selector = [
    'button:not([disabled]):not([aria-hidden="true"])',
    'a[href]:not([aria-hidden="true"])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"]):not([disabled])'
  ].join(", ");

  const all = Array.from(root.querySelectorAll<HTMLElement>(selector));
  return all.filter((el) => {
    if (el.offsetParent === null) {
      const style = window.getComputedStyle(el);
      if (style.position !== "fixed" || style.display === "none" || style.visibility === "hidden") {
        return false;
      }
    }
    const rect = el.getBoundingClientRect();
    return rect.width > 4 && rect.height > 4;
  });
}

export function focusPreferredTvElement(root?: HTMLElement | null): boolean {
  if (typeof document === "undefined") return false;
  const scope = root || document.body;
  if (!scope) return false;
  const preferred = scope.querySelector<HTMLElement>('[data-tv-autofocus="true"]:not([disabled])');
  if (preferred) {
    preferred.focus({ preventScroll: true });
    return true;
  }
  const list = getFocusableTvElements(scope);
  if (list.length > 0) {
    list[0].focus({ preventScroll: true });
    return true;
  }
  return false;
}

export function getTopmostOpenDialog(): HTMLElement | null {
  if (typeof document === "undefined") return null;
  const dialogs = Array.from(document.querySelectorAll<HTMLElement>('[role="dialog"]'));
  let best: HTMLElement | null = null;
  let bestZ = -Infinity;
  for (const el of dialogs) {
    const style = window.getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") continue;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) continue;
    const parsedZ = parseInt(style.zIndex || "0", 10);
    const z = Number.isFinite(parsedZ) ? parsedZ : 0;
    if (z >= bestZ) {
      bestZ = z;
      best = el;
    }
  }
  return best;
}

export function runSpatialDpadStep(
  direction: DpadDirection,
  container?: HTMLElement | null
): boolean {
  if (typeof document === "undefined") return false;
  const scope = container || document.body;
  if (!scope) return false;

  const candidates = getFocusableTvElements(scope);
  if (candidates.length === 0) return false;

  const current = document.activeElement as HTMLElement | null;
  if (!current || !scope.contains(current) || candidates.indexOf(current) === -1) {
    const preferred =
      candidates.find((el) => el.getAttribute("data-tv-autofocus") === "true") || candidates[0];
    preferred.focus({ preventScroll: false });
    try {
      preferred.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "auto" });
    } catch {
      preferred.scrollIntoView(false);
    }
    return true;
  }

  const curRect = current.getBoundingClientRect();
  const curCx = curRect.left + curRect.width / 2;
  const curCy = curRect.top + curRect.height / 2;

  let bestEl: HTMLElement | null = null;
  let bestScore = Infinity;

  for (const cand of candidates) {
    if (cand === current) continue;
    const r = cand.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = cx - curCx;
    const dy = cy - curCy;

    let inDirection = false;
    let primaryDist = 0;
    let crossDist = 0;

    if (direction === "right") {
      inDirection = dx > 6;
      primaryDist = dx;
      crossDist = Math.abs(dy);
    } else if (direction === "left") {
      inDirection = dx < -6;
      primaryDist = -dx;
      crossDist = Math.abs(dy);
    } else if (direction === "down") {
      inDirection = dy > 6;
      primaryDist = dy;
      crossDist = Math.abs(dx);
    } else {
      inDirection = dy < -6;
      primaryDist = -dy;
      crossDist = Math.abs(dx);
    }

    if (!inDirection) continue;

    // Reward candidates overlapping on the perpendicular axis (same row for L/R, same column for U/D)
    const rowOverlap =
      direction === "left" || direction === "right"
        ? Math.min(curRect.bottom, r.bottom) - Math.max(curRect.top, r.top) > 4
        : Math.min(curRect.right, r.right) - Math.max(curRect.left, r.left) > 4;

    const score = primaryDist + crossDist * (rowOverlap ? 0.6 : 2.6);
    if (score < bestScore) {
      bestScore = score;
      bestEl = cand;
    }
  }

  if (bestEl) {
    bestEl.focus({ preventScroll: false });
    try {
      bestEl.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "auto" });
    } catch {
      bestEl.scrollIntoView(false);
    }
    return true;
  }

  return false;
}

export function isAnyFullscreen(): boolean {
  if (typeof document === "undefined") return false;
  const doc = document as any;
  return Boolean(
    doc.fullscreenElement ||
      doc.webkitFullscreenElement ||
      doc.webkitCurrentFullScreenElement ||
      doc.mozFullScreenElement ||
      doc.msFullscreenElement
  );
}

export async function requestAnyFullscreen(el?: HTMLElement | null): Promise<boolean> {
  if (!el || typeof document === "undefined") return false;
  const target = el as any;
  try {
    if (typeof target.requestFullscreen === "function") {
      await target.requestFullscreen();
      return true;
    }
    if (typeof target.webkitRequestFullscreen === "function") {
      target.webkitRequestFullscreen();
      return true;
    }
    if (typeof target.webkitEnterFullscreen === "function") {
      target.webkitEnterFullscreen();
      return true;
    }
    if (typeof target.mozRequestFullScreen === "function") {
      target.mozRequestFullScreen();
      return true;
    }
    if (typeof target.msRequestFullscreen === "function") {
      target.msRequestFullscreen();
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

export async function exitAnyFullscreen(): Promise<boolean> {
  if (typeof document === "undefined") return false;
  const doc = document as any;
  try {
    if (typeof doc.exitFullscreen === "function" && doc.fullscreenElement) {
      await doc.exitFullscreen();
      return true;
    }
    if (typeof doc.webkitExitFullscreen === "function" && (doc.webkitFullscreenElement || doc.webkitCurrentFullScreenElement)) {
      doc.webkitExitFullscreen();
      return true;
    }
    if (typeof doc.webkitCancelFullScreen === "function" && doc.webkitIsFullScreen) {
      doc.webkitCancelFullScreen();
      return true;
    }
    if (typeof doc.mozCancelFullScreen === "function" && doc.mozFullScreenElement) {
      doc.mozCancelFullScreen();
      return true;
    }
    if (typeof doc.msExitFullscreen === "function" && doc.msFullscreenElement) {
      doc.msExitFullscreen();
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

export function onFullscreenChange(handler: () => void): () => void {
  if (typeof document === "undefined") return () => {};
  const events = [
    "fullscreenchange",
    "webkitfullscreenchange",
    "mozfullscreenchange",
    "MSFullscreenChange"
  ];
  events.forEach((ev) => document.addEventListener(ev, handler));
  return () => {
    events.forEach((ev) => document.removeEventListener(ev, handler));
  };
}

