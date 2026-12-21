import {
  Auth,
  AuthProvider,
  UserCredential,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
} from "firebase/auth";

export const PUBLIC_SHARE_URL = "https://movie-arena-49uc.onrender.com";

export const DEFAULT_APP_ORIGIN = PUBLIC_SHARE_URL;

export function getShareUrl(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    if (!window.location.host.includes("ais-dev-") && !window.location.host.includes("ais-pre-")) {
      return window.location.origin;
    }
  }
  return PUBLIC_SHARE_URL;
}

export function getAppOrigin(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    if (window.location.host.includes("ais-dev-") || window.location.host.includes("ais-pre-")) {
      return PUBLIC_SHARE_URL;
    }
    return window.location.origin;
  }
  return PUBLIC_SHARE_URL;
}

export function getLivePairingOrigin(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return PUBLIC_SHARE_URL;
}

export function safeGetStorage(key: string, fallback: string | null = null): string | null {
  try {
    if (typeof window !== "undefined" && typeof window.localStorage !== "undefined") {
      const val = window.localStorage.getItem(key);
      return val !== null ? val : fallback;
    }
  } catch {
    // Restricted storage context (Safari Private Mode, locked WebViews)
  }
  return fallback;
}

export function safeSetStorage(key: string, value: string): boolean {
  try {
    if (typeof window !== "undefined" && typeof window.localStorage !== "undefined") {
      window.localStorage.setItem(key, value);
      return true;
    }
  } catch {
    // Restricted storage context or quota exceeded
  }
  return false;
}

export function safeRemoveStorage(key: string): boolean {
  try {
    if (typeof window !== "undefined" && typeof window.localStorage !== "undefined") {
      window.localStorage.removeItem(key);
      return true;
    }
  } catch {
    // Restricted storage context
  }
  return false;
}

export function safeClearStorage(): boolean {
  try {
    if (typeof window !== "undefined" && typeof window.localStorage !== "undefined") {
      window.localStorage.clear();
      return true;
    }
  } catch {
    // Restricted storage context
  }
  return false;
}

export function safeGetStorageJson<T>(
  key: string,
  fallback: T,
  isValid?: (val: unknown) => val is T
): T {
  const raw = safeGetStorage(key);
  if (raw === null || raw === "") return fallback;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed === null || parsed === undefined) {
      safeRemoveStorage(key);
      return fallback;
    }
    if (isValid && !isValid(parsed)) {
      safeRemoveStorage(key);
      return fallback;
    }
    return parsed as T;
  } catch {
    // Quarantine corrupted JSON entry per-key without disturbing valid keys
    safeRemoveStorage(key);
    return fallback;
  }
}

export function safeGetStorageArray<T = any>(
  key: string,
  itemGuard?: (item: unknown) => boolean
): T[] {
  const raw = safeGetStorage(key);
  if (raw === null || raw === "") return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      safeRemoveStorage(key);
      return [];
    }
    return itemGuard ? (parsed.filter((item) => itemGuard(item)) as T[]) : (parsed as T[]);
  } catch {
    safeRemoveStorage(key);
    return [];
  }
}

export function safeGetStorageObject<T extends Record<string, any>>(
  key: string,
  fallback: T
): T {
  const raw = safeGetStorage(key);
  if (raw === null || raw === "") return fallback;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      safeRemoveStorage(key);
      return fallback;
    }
    return { ...fallback, ...(parsed as Record<string, any>) } as T;
  } catch {
    safeRemoveStorage(key);
    return fallback;
  }
}

export async function safeCopyText(text: string): Promise<boolean> {
  if (!text || typeof window === "undefined") return false;
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to execCommand when Clipboard API is blocked (iOS WebViews, insecure contexts, inside some iframes)
  }
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

export function isInsideIframe(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export function isMobileDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(
    navigator.userAgent || ""
  );
}

export function isIosDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  return (
    /iPad|iPhone|iPod/i.test(ua) ||
    (navigator.platform === "MacIntel" && (navigator.maxTouchPoints || 0) > 1)
  );
}

export function isAndroidDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  return /Android/i.test(navigator.userAgent || "");
}

export function isInAppSocialBrowser(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  return /WhatsApp|Instagram|FBAN|FBAV|FB_IAB|TikTok|BytedanceWebview|Line\/|Snapchat|MicroMessenger|Pinterest|Twitter|; wv\)/i.test(
    ua
  );
}

export function getChromeIntentUrl(targetUrl: string = PUBLIC_SHARE_URL): string {
  const safe = sanitizeExternalUrl(targetUrl) || PUBLIC_SHARE_URL;
  try {
    const parsed = new URL(safe);
    const hostAndPath = `${parsed.host}${parsed.pathname}${parsed.search}${parsed.hash}`;
    const scheme = parsed.protocol.replace(":", "") || "https";
    return `intent://${hostAndPath}#Intent;scheme=${scheme};package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(safe)};end`;
  } catch {
    return safe;
  }
}

export async function getValidIdToken(authInstance: Auth): Promise<string | null> {
  try {
    if (typeof authInstance.authStateReady === "function") {
      await authInstance.authStateReady();
    }
    if (!authInstance.currentUser) return null;
    return await authInstance.currentUser.getIdToken();
  } catch {
    return null;
  }
}

/**
 * Adaptive Google Sign-In:
 * - Inside iframes (such as embedded preview frames): always uses signInWithPopup (redirect is blocked by X-Frame-Options).
 * - Outside iframes (phones & standalone browsers): tries signInWithPopup first, and if blocked/unsupported on mobile,
 *   seamlessly falls back to signInWithRedirect so Google Sign-In still works on phones.
 */
export async function signInWithGoogleAdaptive(
  auth: Auth,
  provider: AuthProvider
): Promise<{ credential: UserCredential | null; redirected: boolean }> {
  if (isInsideIframe()) {
    const credential = await signInWithPopup(auth, provider);
    return { credential, redirected: false };
  }

  // In standalone mobile in-app browsers (WhatsApp/Instagram/etc.) popups are frequently blocked;
  // try popup first unless clearly blocked, then fall back to redirect.
  try {
    const credential = await signInWithPopup(auth, provider);
    return { credential, redirected: false };
  } catch (err: any) {
    const code = err?.code || "";
    const shouldFallbackToRedirect =
      code === "auth/popup-blocked" ||
      code === "auth/operation-not-supported-in-this-environment" ||
      code === "auth/cancelled-popup-request" ||
      (isMobileDevice() && code === "auth/internal-error");

    if (shouldFallbackToRedirect) {
      await signInWithRedirect(auth, provider);
      return { credential: null, redirected: true };
    }
    throw err;
  }
}

export async function resolveGoogleRedirectResult(auth: Auth): Promise<UserCredential | null> {
  try {
    if (isInsideIframe()) return null;
    const result = await getRedirectResult(auth);
    return result;
  } catch (err) {
    throw err;
  }
}

export function formatAuthErrorMessage(err: any): string {
  const code = err?.code || "";
  switch (code) {
    case "auth/user-not-found":
    case "auth/invalid-credential":
    case "auth/wrong-password":
      return "Email or password did not match our records. Double-check your details or create a new account.";
    case "auth/email-already-in-use":
      return "This email is already registered. Switch to the Log In tab to sign in.";
    case "auth/invalid-email":
      return "Please enter a valid email address (for example, name@gmail.com).";
    case "auth/weak-password":
      return "Password is too weak. Please use at least 6 characters.";
    case "auth/too-many-requests":
      return "Too many attempts right now. Please wait a few minutes and try again, or reset your password.";
    case "auth/requires-recent-login":
      return "For your security, please sign out and log back in before deleting your account.";
    case "auth/network-request-failed":
      return "Network connection interrupted. Please check your mobile data or Wi-Fi and try again.";
    case "auth/popup-blocked":
      if (isInAppSocialBrowser()) {
        return "Google Sign-In is blocked inside this app's mini browser. Tap the menu (••• or ⋮) and choose 'Open in Safari' or 'Open in Chrome', or sign up with Email & Password below.";
      }
      return "Your browser blocked the Google sign-in window. Please allow popups or sign up with Email & Password below.";
    case "auth/popup-closed-by-user":
      return "Google sign-in window was closed before finishing. Tap Continue with Google again or sign in with Email.";
    case "auth/unauthorized-domain":
      return `Google Sign-In is not yet authorized for this web domain (${typeof window !== "undefined" ? window.location.hostname : "current host"}). Please add this domain in Firebase Console -> Authentication -> Settings -> Authorized domains, or sign up with Email & Password below.`;
    case "auth/operation-not-supported-in-this-environment":
      if (isInAppSocialBrowser()) {
        return "This in-app browser restricts Google Sign-In. Open Movie Arena in Chrome or Safari, or use Email & Password below.";
      }
      return "Google Sign-In cannot open in this browser environment. Please use Chrome/Safari or sign up with Email & Password.";
    default:
      return err?.message || "Authentication failed. Please check your details and try again.";
  }
}

export interface SanitizeUrlOptions {
  allowMagnet?: boolean;
  allowRelative?: boolean;
}

export function sanitizeExternalUrl(
  rawUrl: string | null | undefined,
  options: SanitizeUrlOptions = {}
): string {
  if (!rawUrl || typeof rawUrl !== "string") return "";
  const trimmed = rawUrl.trim();
  if (!trimmed || /[\u0000-\u001F\u007F]/.test(trimmed)) return "";

  if (options.allowRelative && trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  if (options.allowMagnet && /^magnet:\?/i.test(trimmed)) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return "";
    }
    if (parsed.username || parsed.password) {
      return "";
    }
    return parsed.href;
  } catch {
    return "";
  }
}

