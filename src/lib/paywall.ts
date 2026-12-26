export const PAID_LAUNCH_ISO = "2027-01-15T00:00:00+03:00"; // Midnight East Africa Time (Kenya)
export const PAID_LAUNCH_TIMESTAMP = Date.parse(PAID_LAUNCH_ISO);

export interface PaywallProfile {
  role?: string;
  status?: string;
  subscriptionType?: "trial" | "premium" | string;
  premiumExpiry?: string;
  trialExpiry?: string;
}

export interface PaywallStatus {
  allowed: boolean;
  reason: "free_launch_window" | "admin_exempt" | "active_subscription" | "paid_required";
  isBeforePaidLaunch: boolean;
  daysLeft: number;
  hoursLeft: number;
  minutesLeft: number;
  secondsLeft: number;
  premiumDaysLeft: number;
  paidLaunchLabel: string;
}

export function getLaunchCountdown(nowMs: number = Date.now()) {
  const diff = PAID_LAUNCH_TIMESTAMP - nowMs;
  if (diff <= 0) {
    return {
      isBeforeLaunch: false,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {
    isBeforeLaunch: true,
    days,
    hours,
    minutes,
    seconds
  };
}

/**
 * Single centralized paywall check for Movie Arena.
 * - Free for everyone through Jan 14, 2027 (EAT).
 * - Starting Jan 15, 2027, requires an active paid subscription (or admin/active staff role).
 */
export function checkPaywallAccess(params: {
  profile?: PaywallProfile | null;
  isVerifiedAdmin?: boolean;
  isCeo?: boolean;
  nowMs?: number;
}): PaywallStatus {
  const { profile, isVerifiedAdmin = false, isCeo = false, nowMs = Date.now() } = params;
  const countdown = getLaunchCountdown(nowMs);

  let premiumDaysLeft = 0;
  let hasActivePremium = false;
  if (profile?.subscriptionType === "premium" && profile?.premiumExpiry) {
    const premExpMs = Date.parse(profile.premiumExpiry);
    if (Number.isFinite(premExpMs) && premExpMs > nowMs) {
      hasActivePremium = true;
      premiumDaysLeft = Math.ceil((premExpMs - nowMs) / 86400000);
    }
  }

  const isPrivileged = Boolean(
    isVerifiedAdmin ||
      isCeo ||
      profile?.role === "admin" ||
      (profile?.role === "employee" && profile?.status === "active")
  );

  let allowed = true;
  let reason: PaywallStatus["reason"] = "free_launch_window";

  if (countdown.isBeforeLaunch) {
    allowed = true;
    reason = "free_launch_window";
  } else if (isPrivileged) {
    allowed = true;
    reason = "admin_exempt";
  } else if (hasActivePremium) {
    allowed = true;
    reason = "active_subscription";
  } else {
    allowed = false;
    reason = "paid_required";
  }

  return {
    allowed,
    reason,
    isBeforePaidLaunch: countdown.isBeforeLaunch,
    daysLeft: countdown.days,
    hoursLeft: countdown.hours,
    minutesLeft: countdown.minutes,
    secondsLeft: countdown.seconds,
    premiumDaysLeft,
    paidLaunchLabel: "Jan 15"
  };
}
