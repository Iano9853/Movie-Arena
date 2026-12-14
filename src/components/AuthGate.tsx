import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Film, 
  Sparkles, 
  Lock, 
  Mail, 
  User as UserIcon, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  KeyRound, 
  Crown, 
  Zap, 
  RefreshCw, 
  AlertCircle, 
  Inbox,
  Tv,
  Download,
  Clock,
  Send,
  Smartphone,
  Cake
} from "lucide-react";
import { auth, db, googleProvider } from "../lib/firebase";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  sendPasswordResetEmail, 
  sendEmailVerification, 
  updateProfile,
  signOut,
  applyActionCode
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { logFirestoreError, OperationType } from "../lib/firebaseErrors";
import {
  safeGetStorage,
  safeSetStorage,
  safeCopyText,
  signInWithGoogleAdaptive,
  resolveGoogleRedirectResult,
  formatAuthErrorMessage,
  isInAppSocialBrowser,
  getAppOrigin,
  getShareUrl,
  isAndroidDevice,
  getChromeIntentUrl,
} from "../lib/safeWeb";
import CinemaWelcomeExperience from "./CinemaWelcomeExperience";
import BrandedVerificationCelebration from "./BrandedVerificationCelebration";
import BrandedEmailPreviewModal from "./BrandedEmailPreviewModal";
import { runSpatialDpadStep, setTvOptOut } from "../lib/smartTv";

interface AuthGateProps {
  onAuthenticated: (user: any, profile: any) => void;
  onInstallApp?: (e?: React.MouseEvent) => void;
  isPwaStandalone?: boolean;
  onOpenBirthdayTribute?: () => void;
  onPromoTrigger?: (context: "signup" | "login") => void;
  onEnterTvMode?: () => void;
}

const AVATARS = [
  { id: "cinema_vip", emoji: "👑", label: "VIP Master", bg: "from-sky-600 to-sky-500" },
  { id: "ninja_anime", emoji: "🥷", label: "Anime Shinobi", bg: "from-sky-500 to-sky-500" },
  { id: "cyber_hacker", emoji: "⚡", label: "Cyber Streamer", bg: "from-sky-500 to-sky-500" },
  { id: "dj_afro", emoji: "🎧", label: "DJ Afro Fan", bg: "from-emerald-600 to-sky-500" },
  { id: "kdrama_star", emoji: "🫰", label: "K-Drama Stan", bg: "from-sky-500 to-sky-500" },
  { id: "toon_hero", emoji: "🎨", label: "Toon Master", bg: "from-sky-500 to-sky-500" },
];

export default function AuthGate({ onAuthenticated, onInstallApp, isPwaStandalone, onOpenBirthdayTribute, onPromoTrigger, onEnterTvMode }: AuthGateProps) {
  // Modes: 'signup' (Create Account), 'login' (Sign In), 'forgot' (Reset Password), 'signup_celebration' (3D Ticket), 'verify_pending' (Verify Email Screen)
  const [authMode, setAuthMode] = useState<"signup" | "login" | "forgot" | "signup_celebration" | "verify_pending">("signup");
  
  // Form fields
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0].id);
  
  // Visibility toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // UI states
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [verificationTargetEmail, setVerificationTargetEmail] = useState<string>("");
  const [resendCooldown, setResendCooldown] = useState(0);
  const [isResending, setIsResending] = useState(false);
  const [resetEmailSent, setResetEmailSent] = useState<string | null>(null);

  // Cinema Welcome Stage state
  const [showCinemaWelcome, setShowCinemaWelcome] = useState(false);
  const [welcomeUser, setWelcomeUser] = useState<any>(null);
  const [welcomeProfile, setWelcomeProfile] = useState<any>(null);

  // Branded Verification Celebration & Email Preview Modal
  const [showBrandedCelebration, setShowBrandedCelebration] = useState(false);
  const [showBrandedEmailPreview, setShowBrandedEmailPreview] = useState(false);
  const [celebrationEmail, setCelebrationEmail] = useState<string>("");
  const [celebrationName, setCelebrationName] = useState<string>("");
  const [copiedAppLink, setCopiedAppLink] = useState(false);
  const inAppBrowserDetected = isInAppSocialBrowser();

  // Complete a Google Sign-In user session + Firestore profile sync
  const finalizeGoogleUserSession = async (user: any) => {
    let userProfileData: any = {
      uid: user.uid,
      fullName: user.displayName || user.email?.split("@")[0] || "VIP Streamer",
      email: user.email,
      role: "customer",
      points: 3000,
      avatar: AVATARS[0].id,
      bio: "Authenticated via Google Cloud ID 🚀",
      emailVerified: true,
      subscriptionType: "premium",
      status: "active",
      premiumExpiry: "2030-12-31"
    };

    try {
      const userDocRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(userDocRef);
      if (docSnap.exists()) {
        userProfileData = { ...userProfileData, ...docSnap.data(), uid: user.uid, emailVerified: true };
        await setDoc(userDocRef, { emailVerified: true }, { merge: true });
      } else {
        await setDoc(userDocRef, {
          ...userProfileData,
          createdAt: serverTimestamp()
        });
      }
    } catch (fErr) {
      logFirestoreError(fErr, OperationType.WRITE, `users/${user.uid}`);
    }

    const welcomeKey = `has_seen_cinema_welcome_${user.uid}`;
    const hasSeenWelcome = safeGetStorage(welcomeKey);

    setWelcomeUser(user);
    setWelcomeProfile(userProfileData);

    if (!hasSeenWelcome) {
      safeSetStorage(welcomeKey, "true");
      setShowCinemaWelcome(true);
    } else {
      setSuccessMessage(`Welcome back, ${user.displayName || "VIP Member"}! 🎬`);
      setTimeout(() => {
        onAuthenticated(user, userProfileData);
      }, 450);
    }
  };

  // Handle Google Redirect result + URL parameters for email verification actions on mount
  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Check if returning from Google mobile redirect flow
    resolveGoogleRedirectResult(auth)
      .then(async (redirectResult) => {
        if (redirectResult?.user) {
          setLoading(true);
          try {
            await finalizeGoogleUserSession(redirectResult.user);
          } finally {
            setLoading(false);
          }
        }
      })
      .catch((err) => {
        if (err?.code && err.code !== "auth/null-user") {
          setErrorMessage(formatAuthErrorMessage(err));
        }
      });

    // 2. Check email verification action parameters
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const mode = urlParams.get("mode");
      const oobCode = urlParams.get("oobCode");
      const emailParam = urlParams.get("email");

      if (mode === "verifyEmail" && oobCode) {
        setLoading(true);
        applyActionCode(auth, oobCode)
          .then(async () => {
            if (auth.currentUser) {
              try { await auth.currentUser.reload(); } catch (_) {}
            }
            const targetMail = emailParam || auth.currentUser?.email || "subscriber@moviearena.app";
            setCelebrationEmail(targetMail);
            setCelebrationName(targetMail.split("@")[0]);
            if (emailParam) setEmail(emailParam);
            setShowBrandedCelebration(true);
            try {
              window.history.replaceState({}, document.title, window.location.pathname);
            } catch (_) {}
          })
          .catch((err) => {
            console.warn("[AuthGate] applyActionCode notice:", err);
            try {
              window.history.replaceState({}, document.title, window.location.pathname);
            } catch (_) {}
            setAuthMode("login");
            setErrorMessage("Verification link has already been used or expired. If you already verified, simply sign in below — or request a fresh confirmation email.");
          })
          .finally(() => setLoading(false));
      } else if (mode === "verifyEmail") {
        if (emailParam) setEmail(emailParam);
        setAuthMode("login");
        setSuccessMessage("Once you have clicked the confirmation link in your email inbox, enter your password below to log in.");
        try {
          window.history.replaceState({}, document.title, window.location.pathname);
        } catch (_) {}
      }
    } catch (e) {
      console.warn("URL verification parsing error:", e);
    }
  }, []);

  // Cooldown countdown timer for resending verification email
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  // Allow Smart TV remote arrow keys to move cleanly across AuthGate buttons and fields
  useEffect(() => {
    const onAuthKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "ArrowUp" && e.key !== "ArrowDown" && e.key !== "ArrowLeft" && e.key !== "ArrowRight") {
        return;
      }
      const active = document.activeElement as HTMLInputElement | null;
      const isTextInput = active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA");
      if (isTextInput && (e.key === "ArrowLeft" || e.key === "ArrowRight") && active.value.length > 0) {
        return;
      }
      const card = document.getElementById("arena-auth-portal-card");
      const dir =
        e.key === "ArrowUp" ? "up" : e.key === "ArrowDown" ? "down" : e.key === "ArrowLeft" ? "left" : "right";
      if (runSpatialDpadStep(dir, card)) {
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", onAuthKeyDown);
    return () => window.removeEventListener("keydown", onAuthKeyDown);
  }, []);

  // Password strength calculation
  const getPasswordStrength = (pass: string) => {
    if (!pass) return { score: 0, label: "Empty", color: "bg-zinc-800" };
    let score = 0;
    if (pass.length >= 6) score += 1;
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;

    if (score <= 1) return { score: 1, label: "Weak", color: "bg-sky-500", text: "text-sky-400" };
    if (score === 2 || score === 3) return { score: 2, label: "Good", color: "bg-sky-500", text: "text-sky-400" };
    if (score === 4) return { score: 3, label: "Strong", color: "bg-emerald-500", text: "text-emerald-400" };
    return { score: 4, label: "VIP Shield 🛡️", color: "bg-sky-400", text: "text-sky-300" };
  };

  const passwordStrength = getPasswordStrength(password);

  // 1. Handle Registration (Sign Up) -> Strict Verification Mandate
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const cleanEmail = email.trim();
    const cleanUsername = username.trim();

    if (!cleanUsername) {
      setErrorMessage("Please choose a username or full name.");
      return;
    }
    if (!cleanEmail) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match. Please verify both passwords.");
      return;
    }

    setLoading(true);
    try {
      // 1. Create Firebase Auth user
      const userCredential = await createUserWithEmailAndPassword(auth, cleanEmail, password);
      const user = userCredential.user;

      // 2. Set Firebase Profile displayName
      await updateProfile(user, {
        displayName: cleanUsername
      });

      // 3. Send Email Verification link using safe return URL (handleCodeInApp: false avoids unauthorized-continue-uri errors on shared preview domains)
      const origin = getAppOrigin();
      const customVerificationUrl = `${origin}/?mode=verifyEmail&email=${encodeURIComponent(cleanEmail)}`;

      try {
        await sendEmailVerification(user, {
          url: customVerificationUrl,
          handleCodeInApp: false,
        });
      } catch (verErr: any) {
        console.warn("sendEmailVerification actionSettings fallback:", verErr);
        try {
          await sendEmailVerification(user);
        } catch (e2) {
          console.warn("Default sendEmailVerification notice:", e2);
        }
      }

      // 3.5 Optional Branded HTML Email Relay (backend only sends SMTP if credentials + oobCode exist)
      try {
        const idToken = await user.getIdToken();
        await fetch("/api/auth/send-verification-email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(idToken ? { Authorization: `Bearer ${idToken}` } : {})
          },
          body: JSON.stringify({
            email: cleanEmail,
            displayName: cleanUsername,
            verificationUrl: customVerificationUrl
          })
        });
      } catch (bErr) {
        console.warn("Branded email dispatch notice:", bErr);
      }

      // 4. Save user document in Firestore /users/{uid}
      const newUserData = {
        uid: user.uid,
        fullName: cleanUsername,
        email: cleanEmail,
        role: "customer",
        points: 2500, // Sign up VIP bonus
        avatar: selectedAvatar,
        bio: "Cinema lover & verified Movie Arena streamer 🍿",
        emailVerified: false,
        subscriptionType: "premium",
        status: "active",
        premiumExpiry: "2030-12-31",
        createdAt: serverTimestamp()
      };

      try {
        await setDoc(doc(db, "users", user.uid), newUserData);
      } catch (fErr) {
        logFirestoreError(fErr, OperationType.CREATE, `users/${user.uid}`);
      }

      // 5. User MUST verify email first before logging in! Sign out of temporary registration session
      await signOut(auth);

      setVerificationTargetEmail(cleanEmail);
      setCelebrationEmail(cleanEmail);
      setCelebrationName(cleanUsername);
      setResendCooldown(60);

      // Trigger 3D Sign-Up Celebration Animation Screen + Josephine Technologies Launch Ad
      setAuthMode("signup_celebration");
      onPromoTrigger?.("signup");

      // After 3.2 seconds of celebration, move to Email Verification Pending screen
      setTimeout(() => {
        setAuthMode("verify_pending");
      }, 3200);

    } catch (err: any) {
      console.error("Sign up failed:", err);
      setErrorMessage(formatAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // Resend Email Verification link from verification screen or login check
  const handleResendVerificationEmail = async () => {
    if (resendCooldown > 0 || isResending) return;
    const target = (verificationTargetEmail || email).trim();
    if (!target) {
      setErrorMessage("Please enter your registered email address above to resend the confirmation link.");
      return;
    }

    if (!password) {
      setErrorMessage("Please enter your password in the box below so we can securely resend your Firebase verification email.");
      return;
    }

    setIsResending(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    const origin = getAppOrigin();
    const customVerificationUrl = `${origin}/?mode=verifyEmail&email=${encodeURIComponent(target)}`;

    try {
      const userCredential = await signInWithEmailAndPassword(auth, target, password);
      await userCredential.user.reload();
      if (userCredential.user.emailVerified) {
        setSuccessMessage("Your email is already verified! Signing you into Movie Arena...");
        await finalizeGoogleUserSession(userCredential.user);
        return;
      }
      try {
        await sendEmailVerification(userCredential.user, { url: customVerificationUrl, handleCodeInApp: false });
      } catch (_) {
        await sendEmailVerification(userCredential.user);
      }
      await signOut(auth);
      setSuccessMessage(`Verification email resent to ${target}! Check your Inbox, Promotions, and Spam folders.`);
      setResendCooldown(60);
    } catch (err: any) {
      try { await signOut(auth); } catch (_) {}
      setErrorMessage(formatAuthErrorMessage(err));
    } finally {
      setIsResending(false);
    }
  };

  // 2. Handle Login (Sign In) -> Strict Email Verification Check
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setErrorMessage("Please enter your email and password.");
      return;
    }

    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, cleanEmail, password);
      const user = userCredential.user;

      // Force reload user token from Firebase servers to fetch freshest emailVerified state
      await user.reload();

      // STRICT VERIFICATION CHECK: Email MUST be verified!
      if (!user.emailVerified) {
        // Sign out immediately so unverified sessions cannot access
        await signOut(auth);
        setVerificationTargetEmail(cleanEmail);
        setErrorMessage(`⚠️ Email not verified yet! We sent a confirmation link to ${cleanEmail}. Please check your Inbox and Spam/Junk folder, click the verification link, then log in.`);
        setAuthMode("verify_pending");
        setLoading(false);
        return;
      }

      // If email is verified, fetch Firestore user profile
      let userProfileData: any = {
        uid: user.uid,
        fullName: user.displayName || cleanEmail.split("@")[0],
        email: user.email,
        role: "customer",
        points: 2500,
        avatar: selectedAvatar,
        emailVerified: true,
        premiumExpiry: "2030-12-31"
      };

      try {
        const userDocRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(userDocRef);
        if (docSnap.exists()) {
          userProfileData = { ...userProfileData, ...docSnap.data(), uid: user.uid, emailVerified: true };
          // Update verified state in firestore
          await setDoc(userDocRef, { emailVerified: true }, { merge: true });
        } else {
          await setDoc(userDocRef, {
            ...userProfileData,
            createdAt: serverTimestamp()
          });
        }
      } catch (err) {
        logFirestoreError(err, OperationType.WRITE, `users/${user.uid}`);
      }

      // Check if user has already seen cinema welcome
      const welcomeKey = `has_seen_cinema_welcome_${user.uid}`;
      const hasSeenWelcome = safeGetStorage(welcomeKey);

      setWelcomeUser(user);
      setWelcomeProfile(userProfileData);

      if (!hasSeenWelcome) {
        safeSetStorage(welcomeKey, "true");
        setShowCinemaWelcome(true);
      } else {
        // Direct entry with quick welcome message
        setSuccessMessage("Signed in successfully! Welcome back to Movie Arena 🎬");
        setTimeout(() => {
          onAuthenticated(user, userProfileData);
        }, 500);
      }

    } catch (err: any) {
      console.warn("Sign in notice:", err);
      setErrorMessage(formatAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // 3. Handle Adaptive Google Sign In / Sign Up (Popup in iframe or desktop, automatic Redirect fallback on mobile)
  const handleGoogleAuth = async () => {
    setErrorMessage(null);
    setSuccessMessage(null);
    setLoading(true);
    try {
      const { credential, redirected } = await signInWithGoogleAdaptive(auth, googleProvider);
      if (redirected) {
        setSuccessMessage("Opening Google Sign-In...");
        return;
      }
      if (credential?.user) {
        await finalizeGoogleUserSession(credential.user);
      }
    } catch (err: any) {
      console.error("Google Auth error:", err);
      setErrorMessage(formatAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // 4. Handle Password Reset Link
  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setResetEmailSent(null);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) {
      setErrorMessage("Please enter the email address used to sign up.");
      return;
    }

    setLoading(true);
    try {
      const actionCodeSettings = {
        url: getAppOrigin(),
        handleCodeInApp: false,
      };

      try {
        await sendPasswordResetEmail(auth, cleanEmail, actionCodeSettings);
      } catch (e1) {
        await sendPasswordResetEmail(auth, cleanEmail);
      }

      setResetEmailSent(cleanEmail);
      setResendCooldown(60);
      setSuccessMessage(`Password reset link dispatched directly to ${cleanEmail}!`);
    } catch (err: any) {
      console.error("Reset password error:", err);
      setErrorMessage(formatAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // Render Branded Post-Verification Celebration Screen if active
  if (showBrandedCelebration) {
    return (
      <BrandedVerificationCelebration
        userEmail={celebrationEmail || email || "subscriber@moviearena.app"}
        userName={celebrationName || username || (celebrationEmail ? celebrationEmail.split("@")[0] : "VIP Member")}
        onEnterCinema={() => {
          setShowBrandedCelebration(false);
          setAuthMode("login");
          setSuccessMessage("Email verified successfully! Please enter your password to log in and stream in 4K.");
        }}
        onOpenEmailPreview={() => setShowBrandedEmailPreview(true)}
      />
    );
  }

  // Render Full-Screen Cinema Welcome Experience if active
  if (showCinemaWelcome && welcomeUser) {
    return (
      <CinemaWelcomeExperience 
        user={welcomeUser}
        profile={welcomeProfile}
        onEnterApp={() => {
          setShowCinemaWelcome(false);
          onAuthenticated(welcomeUser, welcomeProfile);
        }}
      />
    );
  }

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-[#0a0f18] text-white flex items-start sm:items-center justify-center p-3 sm:p-6 py-6"
    >
      {/* Dynamic Cinematic Ambient Background Glows (Desktop only to prevent mobile lag) */}
      <div className="hidden sm:block fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[28rem] h-[28rem] bg-sky-500/10 rounded-full blur-3xl" />
        
        {/* Subtle Cinema Grid lines */}
        <div 
          className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]" 
        />
      </div>

      {/* Main Card Container (clean 2D transform-safe for iOS/Android keyboard & input focus) */}
      <motion.div 
        id="arena-auth-portal-card"
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="w-full max-w-xl relative my-auto z-10"
      >
        {/* Elegant Slate-Navy Cinema Card Frame */}
        <div className="relative rounded-3xl bg-[#101826] border border-white/10 p-6 sm:p-8 shadow-2xl overflow-hidden">
          
          {/* Quick Top Action Strip: Smart TV Mode + Install App + Birthday Tribute */}
          {(onInstallApp || onOpenBirthdayTribute || onEnterTvMode) && (
            <div className="flex flex-col gap-3 pb-4 mb-5 border-b border-white/10">
              {onEnterTvMode && (
                <button
                  id="authgate-tv-mode-btn"
                  type="button"
                  onClick={() => {
                    setTvOptOut(false);
                    onEnterTvMode();
                  }}
                  className="w-full min-h-[48px] px-4 py-3 rounded-2xl text-xs sm:text-sm font-black flex items-center justify-between gap-2 cursor-pointer transition-colors bg-cyan-500 hover:bg-cyan-400 text-slate-950 border border-cyan-300 shadow-lg focus:outline-none focus:ring-4 focus:ring-white"
                >
                  <span className="flex items-center gap-2.5">
                    <Tv className="w-5 h-5 shrink-0" />
                    <span>Watching on a Smart TV? Open TV Mode (No Login)</span>
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              )}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  {onInstallApp && (
                    <button
                      id="authgate-install-app-btn"
                      type="button"
                      onClick={onInstallApp}
                      className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-sky-400 ${
                        isPwaStandalone
                          ? "bg-emerald-500/15 border border-emerald-500/40 text-emerald-300"
                          : "bg-[#0a0f18] hover:bg-[#152033] text-sky-400 border border-sky-400/50"
                      }`}
                    >
                      <Smartphone className="w-4 h-4 shrink-0" />
                      <Download className="w-3.5 h-3.5 shrink-0" />
                      <span>{isPwaStandalone ? "App Installed" : "Install App"}</span>
                    </button>
                  )}
                  {onOpenBirthdayTribute && (
                    <button
                      id="authgate-birthday-tribute-btn"
                      type="button"
                      onClick={onOpenBirthdayTribute}
                      className="min-h-[40px] p-2 rounded-xl bg-gradient-to-br from-sky-500/20 to-sky-500/20 hover:from-sky-500/35 hover:to-sky-500/35 border border-sky-400/40 text-sky-300 hover:text-sky-200 flex items-center justify-center cursor-pointer transition-transform duration-150 hover:scale-105 active:scale-95 shadow-md"
                      title="Happy Birthday Alphonsa Nthenya (Nov 25)"
                      aria-label="Open Birthday Shoutout for Alphonsa Nthenya"
                    >
                      <Cake className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <span className="text-[11px] font-mono text-zinc-400">
                  Phone/PC requires sign-in
                </span>
              </div>
            </div>
          )}

          {/* Top Brand Banner & Movie Arena Badge */}
          <div className="text-center mb-6 relative">
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/15 border border-sky-500/30 mb-3.5 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-sky-300 font-mono">
                Movie Arena • Official Cinema
              </span>
              <Crown className="w-3.5 h-3.5 text-sky-400" />
            </motion.div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center justify-center gap-2 font-display">
              <span>
                {authMode === "signup" && "Create Cinema Account"}
                {authMode === "login" && "Welcome to Movie Arena"}
                {authMode === "forgot" && "Password Recovery"}
                {authMode === "signup_celebration" && "VIP Pass Issued!"}
                {authMode === "verify_pending" && "Verify Your Email"}
              </span>
              <span className="text-sky-400">🍿</span>
            </h1>

            <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-md mx-auto">
              {authMode === "signup" && "Sign up to stream unlimited 4K movies, trending series, live sports, and wildlife documentaries."}
              {authMode === "login" && "Log in to your account to stream unlimited movies, series, live sports, and VIP music."}
              {authMode === "forgot" && "Enter your registered email to receive an official password reset link."}
              {authMode === "signup_celebration" && "Congratulations! Your streaming credentials are ready."}
              {authMode === "verify_pending" && "Please confirm your email address to unlock your account and proceed to log in."}
            </p>
          </div>

          {/* Mode Switcher Tabs */}
          {(authMode === "signup" || authMode === "login") && (
            <div className="grid grid-cols-2 p-1 bg-[#0a0f18] rounded-2xl border border-white/10 mb-5">
              <button
                id="auth-tab-login"
                type="button"
                onClick={() => {
                  setAuthMode("login");
                  setErrorMessage(null);
                  setSuccessMessage(null);
                }}
                className={`py-2.5 px-4 rounded-xl text-xs font-bold tracking-wider uppercase transition-colors duration-150 flex items-center justify-center gap-2 cursor-pointer ${
                  authMode === "login" 
                    ? "bg-cyan-500 text-slate-950 font-extrabold shadow-sm" 
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Log In</span>
              </button>

              <button
                id="auth-tab-signup"
                type="button"
                onClick={() => {
                  setAuthMode("signup");
                  setErrorMessage(null);
                  setSuccessMessage(null);
                }}
                className={`py-2.5 px-4 rounded-xl text-xs font-bold tracking-wider uppercase transition-colors duration-150 flex items-center justify-center gap-2 cursor-pointer ${
                  authMode === "signup" 
                    ? "bg-cyan-500 text-slate-950 font-extrabold shadow-sm" 
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Create Account</span>
              </button>
            </div>
          )}

          {/* Google Sign In / Sign Up */}
          {(authMode === "signup" || authMode === "login") && (
            <div className="mb-5 space-y-2.5">

              <button
                id="google-direct-auth-button"
                type="button"
                disabled={loading}
                onClick={handleGoogleAuth}
                className="w-full py-2.5 px-4 bg-white/5 hover:bg-white/10 active:scale-[0.98] border border-white/10 rounded-2xl flex items-center justify-center gap-3 transition-all duration-200 cursor-pointer shadow group"
              >
                <svg className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span className="text-xs font-semibold text-zinc-200">
                  {authMode === "signup" ? "Sign Up with Google" : "Continue with Google"}
                </span>
                <span className="text-[9px] px-2 py-0.5 rounded-md bg-sky-500/15 text-sky-300 font-mono font-bold border border-sky-500/30">
                  Instant ✓
                </span>
              </button>

              {inAppBrowserDetected && (
                <div className="p-2.5 rounded-xl bg-neutral-900/50 border border-sky-500/30 text-[11px] text-sky-300 flex flex-wrap items-center justify-between gap-2">
                  <span>In-app browser detected. Use Email below or open in Chrome/Safari for Google Sign-In &amp; full video playback.</span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {isAndroidDevice() && (
                      <a
                        href={getChromeIntentUrl(getShareUrl())}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-black text-[10px] cursor-pointer"
                      >
                        Open in Chrome
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={async () => {
                        const ok = await safeCopyText(getShareUrl());
                        if (ok) {
                          setCopiedAppLink(true);
                          setTimeout(() => setCopiedAppLink(false), 2500);
                        }
                      }}
                      className="px-2.5 py-1 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 font-bold text-[10px] border border-sky-500/30 cursor-pointer shrink-0"
                    >
                      {copiedAppLink ? "Copied ✓" : "Copy Link"}
                    </button>
                  </div>
                </div>
              )}

              <div className="relative flex items-center justify-center my-3">
                <div className="border-t border-white/10 w-full" />
                <span className="bg-[#0b0e18] px-3 text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                  Or enter credentials
                </span>
                <div className="border-t border-white/10 w-full" />
              </div>
            </div>
          )}

          {/* Feedback Banners with Action Recovery */}
          <AnimatePresence mode="wait">
            {errorMessage && (
              <motion.div 
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mb-4 p-3.5 rounded-2xl bg-sky-500/10 border border-sky-500/30 text-sky-200 text-xs flex flex-col gap-2.5 shadow-lg"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <div className="flex-1 font-medium leading-relaxed">{errorMessage}</div>
                </div>

                {authMode === "login" && (
                  <div className="flex items-center gap-2 pt-1 border-t border-sky-500/20">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode("signup");
                        setErrorMessage(null);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-sky-500 text-black text-[11px] font-bold uppercase transition-all cursor-pointer shadow-sm hover:bg-sky-400"
                    >
                      Create Account →
                    </button>
                  </div>
                )}

                {authMode === "signup" && errorMessage.toLowerCase().includes("already registered") && (
                  <div className="flex items-center gap-2 pt-1 border-t border-sky-500/20">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode("login");
                        setErrorMessage(null);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-sky-500 text-black text-[11px] font-bold uppercase transition-all cursor-pointer shadow-sm hover:bg-sky-400"
                    >
                      Switch to Log In →
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {successMessage && (
              <motion.div 
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mb-4 p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs flex items-start gap-2.5 shadow-lg"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div className="flex-1 font-medium leading-relaxed">{successMessage}</div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 🌟 ANIMATION SCREEN 1: 3D VIP SIGN-UP CELEBRATION */}
          {authMode === "signup_celebration" && (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", damping: 15 }}
              className="py-6 flex flex-col items-center justify-center text-center space-y-5"
            >
              {/* 3D Holographic Cinema Pass */}
              <div className="relative w-64 h-36 rounded-2xl bg-gradient-to-r from-sky-500 via-sky-500 to-sky-600 p-0.5 shadow-[0_15px_50px_rgba(14, 165, 233,0.6)] animate-pulse">
                <div className="w-full h-full bg-zinc-950 rounded-[14px] p-4 flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-sky-500/20 rounded-full blur-xl" />
                  
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-widest text-sky-400 font-mono">
                      VIP CINEMA PASS 🎟️
                    </span>
                    <span className="text-xl">
                      {AVATARS.find(a => a.id === selectedAvatar)?.emoji || "👑"}
                    </span>
                  </div>

                  <div className="text-left">
                    <h3 className="text-sm font-black text-white truncate">{username || "VIP Member"}</h3>
                    <p className="text-[10px] text-zinc-400 font-mono truncate">{email}</p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono text-sky-300">
                    <span>+2,500 POINTS</span>
                    <span className="text-emerald-400 font-bold">PASS GENERATED ✓</span>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <h2 className="text-lg font-black text-white">Sign Up Successful! 🎉</h2>
                <p className="text-xs text-zinc-400">
                  Preparing your email verification dispatch...
                </p>
              </div>

              <div className="w-8 h-8 rounded-full border-2 border-sky-500 border-t-transparent animate-spin" />
            </motion.div>
          )}

          {/* 🌟 SCREEN 2: EMAIL VERIFICATION PENDING SCREEN (Users must verify first) */}
          {authMode === "verify_pending" && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-500/15 via-sky-500/15 to-sky-500/15 border border-sky-500/35 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/20 border border-sky-500/40 flex items-center justify-center mx-auto text-sky-400">
                  <Inbox className="w-6 h-6 animate-bounce" />
                </div>
                
                <div className="space-y-1">
                  <h3 className="text-base font-black text-white">Check Your Email to Verify</h3>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    We sent an official confirmation link to:
                    <br />
                    <span className="font-mono text-sky-300 font-bold text-sm bg-black/40 px-3 py-1 rounded-lg border border-sky-500/20 mt-1 inline-block">
                      {verificationTargetEmail || email}
                    </span>
                  </p>
                </div>
              </div>

              {/* Instructions Steps */}
              <div className="bg-zinc-900/80 rounded-2xl border border-white/10 p-4 space-y-2.5 text-xs text-zinc-300">
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0 font-bold text-[11px]">
                    1
                  </div>
                  <p className="leading-snug">
                    Open your email inbox and click the verification link sent by Firebase / Movie Arena.
                  </p>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0 font-bold text-[11px]">
                    2
                  </div>
                  <p className="leading-snug">
                    <strong className="text-white">Didn't see it?</strong> Check your <span className="text-sky-300 font-bold">Spam / Junk / Promotions</span> folders or search for "noreply".
                  </p>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 font-bold text-[11px]">
                    3
                  </div>
                  <p className="leading-snug">
                    Once clicked, return here and press <strong className="text-white">"Proceed to Log In"</strong>.
                  </p>
                </div>
              </div>

              {/* Optional inline Email/Password inputs for seamless resend without leaving screen */}
              {(!verificationTargetEmail || !password) && (
                <div className="bg-zinc-900/70 rounded-2xl border border-white/10 p-3.5 space-y-2.5">
                  <p className="text-[11px] font-bold text-zinc-300">
                    Need us to resend the verification email? Enter your account credentials below:
                  </p>
                  {!verificationTargetEmail && (
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="yourname@gmail.com"
                      className="w-full px-3.5 py-2.5 bg-black/50 border border-white/10 focus:border-sky-500 rounded-xl text-xs text-white placeholder-zinc-500 outline-none"
                    />
                  )}
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password to resend verification link"
                    className="w-full px-3.5 py-2.5 bg-black/50 border border-white/10 focus:border-sky-500 rounded-xl text-xs text-white placeholder-zinc-500 outline-none"
                  />
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-1">
                <button
                  id="proceed-to-login-after-verify-button"
                  type="button"
                  onClick={() => {
                    setAuthMode("login");
                    setErrorMessage(null);
                    setSuccessMessage(null);
                  }}
                  className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-sky-600 via-sky-600 to-sky-600 text-white font-black text-sm uppercase tracking-wider shadow-[0_6px_25px_rgba(6,182,212,0.45)] hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>I've Verified Email → Proceed to Log In</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>

                <button
                  id="open-branded-email-preview-btn"
                  type="button"
                  onClick={() => setShowBrandedEmailPreview(true)}
                  className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-sky-500/20 to-sky-500/20 hover:from-sky-500/30 hover:to-sky-500/30 text-sky-300 border border-sky-500/30 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                >
                  <Mail className="w-3.5 h-3.5 text-sky-400" />
                  <span>View Branded Email Sample ✉️</span>
                </button>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <button
                    id="resend-verification-link-button"
                    type="button"
                    disabled={resendCooldown > 0 || isResending}
                    onClick={handleResendVerificationEmail}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-50 text-xs font-bold text-zinc-300 hover:text-white border border-white/10 flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    {isResending ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin text-sky-400" />
                        <span>Sending Link...</span>
                      </>
                    ) : resendCooldown > 0 ? (
                      <>
                        <Clock className="w-3.5 h-3.5 text-zinc-400" />
                        <span>Resend in {resendCooldown}s</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 text-sky-400" />
                        <span>Resend Verification Email</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("signup");
                      setErrorMessage(null);
                    }}
                    className="py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-zinc-400 hover:text-white border border-white/10 transition-all cursor-pointer"
                  >
                    Change Email
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Mode 1: SIGN UP FORM */}
          {authMode === "signup" && (
            <form onSubmit={handleSignUp} className="space-y-4">
              {/* 3D Avatar Selector */}
              <div>
                <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-400 mb-2 font-mono flex items-center justify-between">
                  <span>Choose Your 3D VIP Avatar</span>
                  <span className="text-sky-400">Step 1 of 2</span>
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {AVATARS.map((av) => {
                    const isSelected = selectedAvatar === av.id;
                    return (
                      <button
                        key={av.id}
                        type="button"
                        onClick={() => setSelectedAvatar(av.id)}
                        className={`p-2 rounded-xl flex flex-col items-center justify-center transition-all duration-200 cursor-pointer border ${
                          isSelected 
                            ? "bg-gradient-to-br " + av.bg + " border-white shadow-[0_0_15px_rgba(14, 165, 233,0.5)] scale-105" 
                            : "bg-zinc-900/80 border-white/10 hover:border-white/20"
                        }`}
                        title={av.label}
                      >
                        <span className="text-xl">{av.emoji}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Username / Full Name */}
              <div>
                <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-400 mb-1.5 font-mono">
                  Username / Full Name
                </label>
                <div className="relative flex items-center">
                  <UserIcon className="absolute left-3.5 w-4 h-4 text-zinc-400 pointer-events-none" />
                  <input
                    id="signup-username-input"
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. CinemaMaster99"
                    className="w-full pl-10 pr-4 py-3 bg-zinc-900/90 border border-white/10 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 rounded-xl text-sm text-white placeholder-zinc-400 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-400 mb-1.5 font-mono">
                  Email Address (Verification Link Will Be Sent)
                </label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-3.5 w-4 h-4 text-zinc-400 pointer-events-none" />
                  <input
                    id="signup-email-input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="yourname@gmail.com"
                    className="w-full pl-10 pr-4 py-3 bg-zinc-900/90 border border-white/10 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 rounded-xl text-sm text-white placeholder-zinc-400 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Password with Eye Toggle */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[11px] font-black uppercase tracking-wider text-zinc-400 font-mono">
                    Password (Min 6 Characters)
                  </label>
                  {password && (
                    <span className={`text-[10px] font-mono font-bold ${passwordStrength.text}`}>
                      {passwordStrength.label}
                    </span>
                  )}
                </div>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3.5 w-4 h-4 text-zinc-400 pointer-events-none" />
                  <input
                    id="signup-password-input"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-12 py-3 bg-zinc-900/90 border border-white/10 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 rounded-xl text-sm text-white placeholder-zinc-400 outline-none transition-all"
                  />
                  <button
                    id="signup-toggle-password-view"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 text-zinc-400 hover:text-white transition-colors cursor-pointer p-1"
                    title={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                
                {/* Password strength mini bar */}
                {password && (
                  <div className="grid grid-cols-4 gap-1 mt-1.5">
                    <div className={`h-1 rounded-full ${passwordStrength.score >= 1 ? passwordStrength.color : 'bg-zinc-800'}`} />
                    <div className={`h-1 rounded-full ${passwordStrength.score >= 2 ? passwordStrength.color : 'bg-zinc-800'}`} />
                    <div className={`h-1 rounded-full ${passwordStrength.score >= 3 ? passwordStrength.color : 'bg-zinc-800'}`} />
                    <div className={`h-1 rounded-full ${passwordStrength.score >= 4 ? passwordStrength.color : 'bg-zinc-800'}`} />
                  </div>
                )}
              </div>

              {/* Confirm Password with Eye Toggle */}
              <div>
                <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-400 mb-1.5 font-mono">
                  Confirm Password
                </label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3.5 w-4 h-4 text-zinc-400 pointer-events-none" />
                  <input
                    id="signup-confirm-password-input"
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-12 py-3 bg-zinc-900/90 border border-white/10 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 rounded-xl text-sm text-white placeholder-zinc-400 outline-none transition-all"
                  />
                  <button
                    id="signup-toggle-confirm-password-view"
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3.5 text-zinc-400 hover:text-white transition-colors cursor-pointer p-1"
                    title={showConfirmPassword ? "Hide password" : "Show password"}
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                id="signup-submit-button"
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-3.5 px-6 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm tracking-wide shadow-lg shadow-cyan-500/20 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account &amp; Send Verification Email</span>
                    <ArrowRight className="w-4 h-4 text-slate-950" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Mode 2: LOG IN FORM */}
          {authMode === "login" && (
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Email Address */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 font-mono">
                  Registered Email
                </label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
                  <input
                    id="login-email-input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="yourname@gmail.com"
                    className="w-full pl-10 pr-4 py-3 bg-[#0a0f18] border border-white/10 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-xl text-sm text-white placeholder-slate-500 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Password with Eye Toggle & Forgot Password Link */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                    Password
                  </label>
                  <button
                    id="login-forgot-password-link"
                    type="button"
                    onClick={() => {
                      setAuthMode("forgot");
                      setErrorMessage(null);
                      setSuccessMessage(null);
                    }}
                    className="text-[11px] text-cyan-400 hover:text-cyan-300 font-medium transition-colors cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
                  <input
                    id="login-password-input"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-12 py-3 bg-[#0a0f18] border border-white/10 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-xl text-sm text-white placeholder-slate-500 outline-none transition-all"
                  />
                  <button
                    id="login-toggle-password-view"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 text-slate-400 hover:text-white transition-colors cursor-pointer p-1"
                    title={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Verification requirement notice */}
              <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Email Verification Enforced</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setVerificationTargetEmail(email.trim());
                    setAuthMode("verify_pending");
                  }}
                  className="text-xs text-sky-400 hover:text-sky-300 underline font-mono"
                >
                  Verify Email Help
                </button>
              </div>

              {/* Submit Button */}
              <button
                id="login-submit-button"
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-3.5 px-6 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm tracking-wide shadow-lg shadow-cyan-500/20 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                    <span>Verifying & Signing In...</span>
                  </>
                ) : (
                  <>
                    <span>Enter Movie Arena &amp; Stream</span>
                    <ArrowRight className="w-4 h-4 text-slate-950" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Mode 3: FORGOT PASSWORD FORM & CONFIRMATION */}
          {authMode === "forgot" && (
            resetEmailSent ? (
              <div className="space-y-4 animate-fadeIn">
                <div className="p-4 rounded-2xl bg-[#141824] border border-sky-500/30 text-center space-y-2 shadow-xl">
                  <div className="w-12 h-12 rounded-2xl bg-sky-500/20 text-sky-400 mx-auto flex items-center justify-center border border-sky-400/30">
                    <Mail className="w-6 h-6 animate-bounce" />
                  </div>
                  <h3 className="text-base font-black text-white uppercase tracking-tight font-display">
                    Password Reset Link Dispatched! ✉️
                  </h3>
                  <p className="text-xs text-zinc-300">
                    We sent a secure password reset link directly to:
                  </p>
                  <p className="text-sm font-black font-mono text-sky-300 bg-black/40 py-1.5 px-3 rounded-xl border border-sky-500/30 break-all inline-block">
                    {resetEmailSent}
                  </p>
                </div>

                {/* Step-by-Step Instructions */}
                <div className="bg-zinc-900/80 rounded-2xl border border-white/10 p-4 space-y-2.5 text-xs text-zinc-300">
                  <div className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0 font-bold text-[11px]">
                      1
                    </div>
                    <p className="leading-snug">
                      Open your email application and look for a password reset email from <strong>Movie Arena</strong>.
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0 font-bold text-[11px]">
                      2
                    </div>
                    <p className="leading-snug">
                      <strong className="text-white">Check all folders:</strong> If it's not in your Primary Inbox, please check your <span className="text-sky-300 font-bold">Spam, Junk, or Promotions</span> folder.
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0 font-bold text-[11px]">
                      3
                    </div>
                    <p className="leading-snug">
                      Click the link to choose your new password, then return here to log in!
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2.5 pt-1">
                  <button
                    id="forgot-return-to-login-button"
                    type="button"
                    onClick={() => {
                      setAuthMode("login");
                      setResetEmailSent(null);
                      setErrorMessage(null);
                      setSuccessMessage(null);
                    }}
                    className="w-full py-3.5 px-6 rounded-2xl bg-sky-500 hover:bg-sky-400 text-black font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-sky-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Proceed to Log In with New Password</span>
                    <ArrowRight className="w-4 h-4 text-black" />
                  </button>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      disabled={resendCooldown > 0 || loading}
                      onClick={handlePasswordReset}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-50 text-xs font-bold text-zinc-300 hover:text-white border border-white/10 flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      {resendCooldown > 0 ? (
                        <>
                          <Clock className="w-3.5 h-3.5 text-zinc-400" />
                          <span>Resend in {resendCooldown}s</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5 text-sky-400" />
                          <span>Resend Reset Link</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setResetEmailSent(null);
                        setErrorMessage(null);
                        setSuccessMessage(null);
                      }}
                      className="py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-zinc-400 hover:text-white border border-white/10 transition-all cursor-pointer"
                    >
                      Change Email
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePasswordReset} className="space-y-4">
                <div className="p-3.5 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-xs text-sky-200 flex items-start gap-2.5">
                  <KeyRound className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <p>
                    Enter the email address you registered with. If an account is associated with this email, you will immediately receive a secure link directly to your inbox to reset your password.
                  </p>
                </div>

                <div>
                  <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-400 mb-1.5 font-mono">
                    Your Account Email
                  </label>
                  <div className="relative flex items-center">
                    <Mail className="absolute left-3.5 w-4 h-4 text-zinc-400 pointer-events-none" />
                    <input
                      id="forgot-email-input"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="yourname@gmail.com"
                      className="w-full pl-10 pr-4 py-3 bg-zinc-900/90 border border-white/10 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 rounded-xl text-sm text-white placeholder-zinc-400 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                  <button
                    id="forgot-submit-button"
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-3 px-5 rounded-xl bg-sky-500 hover:bg-sky-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <RefreshCw className="w-4 h-4 animate-spin text-black" />
                    ) : (
                      <>
                        <Mail className="w-4 h-4 text-black" />
                        <span>Send Reset Link Directly to Email</span>
                      </>
                    )}
                  </button>

                  <button
                    id="forgot-back-to-login"
                    type="button"
                    onClick={() => {
                      setAuthMode("login");
                      setErrorMessage(null);
                      setSuccessMessage(null);
                    }}
                    className="py-3 px-5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-bold text-xs uppercase tracking-wider border border-white/10 transition-all cursor-pointer"
                  >
                    Back to Log In
                  </button>
                </div>
              </form>
            )
          )}

          {/* Bottom Security & Features Badges */}
          <div className="mt-8 pt-5 border-t border-white/10 grid grid-cols-3 gap-2 text-center text-[10px] text-zinc-400 font-mono">
            <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-white/[0.02]">
              <Film className="w-3.5 h-3.5 text-sky-400 mb-1" />
              <span>4K Movies & Shows</span>
            </div>
            <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-white/[0.02]">
              <Tv className="w-3.5 h-3.5 text-sky-400 mb-1" />
              <span>Live Sports Stadium</span>
            </div>
            <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-white/[0.02]">
              <Download className="w-3.5 h-3.5 text-sky-400 mb-1" />
              <span>Wildlife Sanctuary</span>
            </div>
          </div>

        </div>
      </motion.div>

      {/* Branded Email Preview Modal */}
      <BrandedEmailPreviewModal
        isOpen={showBrandedEmailPreview}
        onClose={() => setShowBrandedEmailPreview(false)}
        userEmail={verificationTargetEmail || email || "subscriber@moviearena.app"}
        userName={username || (verificationTargetEmail ? verificationTargetEmail.split("@")[0] : "VIP Member")}
        verificationUrl={`${getAppOrigin()}/?mode=verifyEmail&email=${encodeURIComponent(verificationTargetEmail || email || "subscriber@moviearena.app")}`}
      />
    </div>
  );
}
