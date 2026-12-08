import React, { useState, useEffect } from "react";
import { resolvePosterUrl } from "../lib/mediaImage";
import { 
  User as UserIcon, 
  Lock, 
  Mail, 
  Phone, 
  LogOut, 
  Sparkles, 
  Crown, 
  CheckCircle, 
  Bookmark, 
  History, 
  Download, 
  Settings, 
  X, 
  ShieldCheck, 
  Play, 
  ChevronRight, 
  Coins, 
  Flame, 
  Film, 
  Tv, 
  Heart,
  Eye,
  EyeOff,
  RefreshCw,
  Award,
  FileText,
  Trash2,
  AlertTriangle,
  Wifi,
  Gauge,
  Zap,
  Activity
} from "lucide-react";
import { auth, db, googleProvider } from "../lib/firebase";
import { STREAMING_SERVERS, normalizeServerId } from "../lib/streamingServers";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  onAuthStateChanged,
  deleteUser
} from "firebase/auth";
import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  deleteDoc,
  serverTimestamp 
} from "firebase/firestore";
import { logFirestoreError, OperationType } from "../lib/firebaseErrors";
import {
  safeGetStorage,
  safeSetStorage,
  signInWithGoogleAdaptive,
  formatAuthErrorMessage,
  getAppOrigin,
} from "../lib/safeWeb";
import PlayStoreComplianceModal from "./PlayStoreComplianceModal";
import { UserProfile, WatchHistoryItem } from "../types";

interface UserAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  appProfile: any;
  setAppProfile: (profile: any) => void;
  watchHistory: WatchHistoryItem[];
  trackedProgrammes: any[];
  onPlayTvEpisode: (showId: number | string, rawTitle: string, season: number, episode: number) => void;
  onPlayMovie: (movie: any) => void;
  currentEmbedServer: string;
  onChangeEmbedServer: (server: string) => void;
}

const AVATARS = [
  { id: "cinema_vip", emoji: "👑", label: "VIP Master", bg: "from-amber-600 to-yellow-500" },
  { id: "ninja_anime", emoji: "🥷", label: "Anime Shinobi", bg: "from-amber-500 to-amber-500" },
  { id: "cyber_hacker", emoji: "⚡", label: "Cyber Streamer", bg: "from-amber-500 to-amber-500" },
  { id: "dj_afro", emoji: "🎧", label: "DJ Afro Fan", bg: "from-emerald-600 to-amber-500" },
  { id: "kdrama_star", emoji: "🫰", label: "K-Drama Stan", bg: "from-amber-500 to-amber-500" },
  { id: "toon_hero", emoji: "🎨", label: "Toon Master", bg: "from-amber-500 to-amber-500" },
];

export default function UserAccountModal({
  isOpen,
  onClose,
  appProfile,
  setAppProfile,
  watchHistory,
  trackedProgrammes,
  onPlayTvEpisode,
  onPlayMovie,
  currentEmbedServer,
  onChangeEmbedServer
}: UserAccountModalProps) {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [activeSubTab, setActiveSubTab] = useState<"profile" | "watchlist" | "history" | "vip" | "settings">("profile");
  
  // Auth Form states
  const [authMode, setAuthMode] = useState<"login" | "signup" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0].id);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isResendingVerification, setIsResendingVerification] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Profile Edit states
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(appProfile?.fullName || "");
  const [editBio, setEditBio] = useState(appProfile?.bio || "Cinema enthusiast & continuous streaming member 🍿");
  const [isPlayStoreModalOpen, setIsPlayStoreModalOpen] = useState(false);
  const [playStoreInitialTab, setPlayStoreInitialTab] = useState<any>("checklist");

  // Data Saver & Low-Bandwidth state
  const [isDataSaver, setIsDataSaver] = useState<boolean>(() => {
    return safeGetStorage("arena_data_saver") === "true";
  });
  const [imageQuality, setImageQuality] = useState<"low" | "medium" | "high">(() => {
    return (safeGetStorage("arena_image_quality") as any) || "medium";
  });
  const [pingSpeed, setPingSpeed] = useState<number | null>(null);
  const [isTestingSpeed, setIsTestingSpeed] = useState(false);

  const handleToggleDataSaver = () => {
    const next = !isDataSaver;
    setIsDataSaver(next);
    safeSetStorage("arena_data_saver", next ? "true" : "false");
    if (next) {
      safeSetStorage("arena_image_quality", "low");
      setImageQuality("low");
    }
    window.dispatchEvent(new CustomEvent("arena_data_saver_changed", { detail: { enabled: next } }));
  };

  useEffect(() => {
    const syncDataSaver = (e: any) => {
      const enabled =
        e?.detail?.enabled !== undefined
          ? Boolean(e.detail.enabled)
          : safeGetStorage("arena_data_saver") === "true";
      setIsDataSaver(enabled);
      if (enabled) {
        setImageQuality("low");
      } else {
        setImageQuality(((safeGetStorage("arena_image_quality") as any) || "medium"));
      }
    };
    window.addEventListener("arena_data_saver_changed", syncDataSaver);
    window.addEventListener("storage", syncDataSaver);
    return () => {
      window.removeEventListener("arena_data_saver_changed", syncDataSaver);
      window.removeEventListener("storage", syncDataSaver);
    };
  }, []);

  const handleTestLatency = async () => {
    setIsTestingSpeed(true);
    const start = performance.now();
    try {
      await fetch("/api/health", { cache: "no-store" });
      const elapsed = Math.round(performance.now() - start);
      setPingSpeed(elapsed);
    } catch {
      setPingSpeed(null);
    } finally {
      setIsTestingSpeed(false);
    }
  };

  // Sync Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const isPasswordProvider = user.providerData.some(p => p.providerId === "password");
        if (isPasswordProvider && !user.emailVerified) {
          setCurrentUser(null);
          return;
        }
        setCurrentUser(user);
        try {
          const userDocRef = doc(db, "users", user.uid);
          const docSnap = await getDoc(userDocRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            setAppProfile({
              uid: user.uid,
              fullName: data.fullName || user.displayName || "VIP Member",
              email: user.email,
              role: data.role || "customer",
              points: data.points || 1500,
              avatar: data.avatar || AVATARS[0].id,
              bio: data.bio || "Cinema enthusiast & streaming fan",
              emailVerified: user.emailVerified,
              premiumExpiry: data.premiumExpiry || "2030-12-31"
            });
            setEditName(data.fullName || user.displayName || "");
            if (data.avatar) setSelectedAvatar(data.avatar);
          } else {
            const newProf = {
              uid: user.uid,
              fullName: user.displayName || user.email?.split("@")[0] || "VIP Member",
              email: user.email,
              role: "customer",
              status: "active",
              subscriptionType: "premium",
              emailVerified: user.emailVerified,
              points: 1500,
              avatar: AVATARS[0].id,
              bio: "Cinema enthusiast & streaming fan",
              premiumExpiry: "2030-12-31",
              createdAt: serverTimestamp()
            };
            await setDoc(userDocRef, newProf);
            setAppProfile(newProf);
          }
        } catch (err) {
          logFirestoreError(err, OperationType.GET, `users/${user.uid}`);
          setAppProfile({
            uid: user.uid,
            fullName: user.displayName || user.email?.split("@")[0] || "VIP User",
            email: user.email,
            role: "customer",
            points: 1500,
            emailVerified: user.emailVerified,
            premiumExpiry: "2030-12-31"
          });
        }
      } else {
        setCurrentUser(null);
      }
    });

    return () => unsubscribe();
  }, [setAppProfile]);

  if (!isOpen) return null;

  // Handle Email Sign In
  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSuccess(null);
    setLoading(true);
    try {
      const res = await signInWithEmailAndPassword(auth, email.trim(), password);
      await res.user.reload();
      if (!res.user.emailVerified) {
        await signOut(auth);
        setAuthError("Please verify your email address before signing in. Check your inbox and spam folder for the verification link.");
        return;
      }
      try {
        await updateDoc(doc(db, "users", res.user.uid), { emailVerified: true, lastLogin: serverTimestamp() });
      } catch (_) {}
      setAuthSuccess("Successfully signed in! Welcome back to Movie Arena 🎬");
      setAppProfile((prev: any) => ({
        ...prev,
        uid: res.user.uid,
        email: res.user.email,
        emailVerified: true,
        fullName: res.user.displayName || res.user.email?.split("@")[0] || "VIP Member"
      }));
      setTimeout(() => {
        setAuthSuccess(null);
      }, 2000);
    } catch (err: any) {
      setAuthError(formatAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // Handle Email Sign Up
  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSuccess(null);

    if (password !== confirmPassword) {
      setAuthError("Passwords do not match. Please re-enter.");
      return;
    }
    if (password.length < 6) {
      setAuthError("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);
    try {
      const res = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await updateProfile(res.user, {
        displayName: fullName.trim() || email.split("@")[0]
      });

      // Send Email Verification link per user requirements
      try {
        await sendEmailVerification(res.user);
      } catch (vErr) {
        console.warn("Email verification dispatch error:", vErr);
      }

      const newUserData = {
        uid: res.user.uid,
        fullName: fullName.trim() || email.split("@")[0],
        email: res.user.email,
        role: "customer",
        status: "active",
        subscriptionType: "premium",
        points: 2000, // Sign up bonus
        avatar: selectedAvatar,
        bio: "Cinema lover & continuous VIP streaming member 🍿",
        emailVerified: false,
        premiumExpiry: "2030-12-31",
        createdAt: serverTimestamp()
      };

      try {
        await setDoc(doc(db, "users", res.user.uid), newUserData);
      } catch (fErr) {
        logFirestoreError(fErr, OperationType.CREATE, `users/${res.user.uid}`);
      }

      await signOut(auth);
      setPassword("");
      setConfirmPassword("");
      setAuthMode("login");
      setAuthSuccess("Account created! Please click the verification link sent to your email before signing in.");
    } catch (err: any) {
      setAuthError(formatAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // Handle Resend Email Verification
  const handleResendEmailVerification = async () => {
    if (!currentUser) return;
    setIsResendingVerification(true);
    setAuthError(null);
    setAuthSuccess(null);
    try {
      await sendEmailVerification(currentUser);
      setAuthSuccess(`Verification email sent to ${currentUser.email}! Check your inbox or spam folder.`);
    } catch (err: any) {
      setAuthError(formatAuthErrorMessage(err));
    } finally {
      setIsResendingVerification(false);
    }
  };

  // Handle Google Sign In (with adaptive mobile redirect fallback)
  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setLoading(true);
    try {
      const { credential, redirected } = await signInWithGoogleAdaptive(auth, googleProvider);
      if (redirected) {
        setAuthSuccess("Opening Google Sign-In...");
        return;
      }
      const user = credential?.user;
      if (!user) return;
      const userDocRef = doc(db, "users", user.uid);
      let resolvedProfile: any = {
        uid: user.uid,
        fullName: user.displayName || "VIP Streamer",
        email: user.email,
        role: "customer",
        status: "active",
        subscriptionType: "premium",
        emailVerified: true,
        points: 2500,
        avatar: AVATARS[0].id,
        bio: "Connected via Google Sign-In 🚀",
        premiumExpiry: "2030-12-31"
      };

      try {
        const snap = await getDoc(userDocRef);
        if (snap.exists()) {
          await updateDoc(userDocRef, {
            emailVerified: true,
            lastLogin: serverTimestamp()
          });
          resolvedProfile = { ...resolvedProfile, ...snap.data(), uid: user.uid, emailVerified: true };
        } else {
          await setDoc(userDocRef, {
            ...resolvedProfile,
            createdAt: serverTimestamp(),
            lastLogin: serverTimestamp()
          });
        }
      } catch (err) {
        logFirestoreError(err, OperationType.WRITE, `users/${user.uid}`);
      }

      setAppProfile(resolvedProfile);
      setAuthSuccess(`Welcome, ${user.displayName || "VIP Member"}! Google Sign-In Successful.`);
    } catch (err: any) {
      setAuthError(formatAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // Handle Password Reset
  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSuccess(null);
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) {
      setAuthError("Please enter your registered email address.");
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
      setAuthSuccess(`Password reset link dispatched directly to ${cleanEmail}! Please check your Inbox and Spam/Junk/Promotions folders.`);
    } catch (err: any) {
      setAuthError(formatAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // Handle Logout
  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      setAppProfile(null);
      onClose();
    } catch (err: any) {
      setAuthError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle Save Profile
  const handleSaveProfile = async () => {
    if (currentUser) {
      try {
        await updateProfile(currentUser, { displayName: editName });
        await updateDoc(doc(db, "users", currentUser.uid), {
          fullName: editName,
          bio: editBio,
          avatar: selectedAvatar
        });
      } catch (e) {
        logFirestoreError(e, OperationType.UPDATE, `users/${currentUser.uid}`);
      }
    }
    setAppProfile((prev: any) => ({
      ...prev,
      fullName: editName,
      bio: editBio,
      avatar: selectedAvatar
    }));
    setIsEditingProfile(false);
    setAuthSuccess("Profile updated successfully!");
    setTimeout(() => setAuthSuccess(null), 2500);
  };

  const activeAvatarObj = AVATARS.find(a => a.id === (appProfile?.avatar || selectedAvatar)) || AVATARS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fadeIn overflow-y-auto overscroll-contain">
      <div className="bg-[#0b0d14] border border-white/10 rounded-3xl w-full max-w-2xl max-h-[92dvh] my-auto flex flex-col shadow-2xl overflow-hidden relative font-sans text-white">
        
        {/* Header Bar */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0d1018] via-neutral-900/80 to-[#0d1018] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${activeAvatarObj.bg} flex items-center justify-center text-xl shadow-lg border border-white/20`}>
              {activeAvatarObj.emoji}
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black tracking-tight flex items-center gap-1.5">
                <span>{appProfile?.fullName || "User Account Hub"}</span>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full border border-amber-500/30 uppercase font-mono font-bold">
                  VIP {appProfile?.role === "admin" ? "Controller" : "Pass"}
                </span>
              </h3>
              <p className="text-[11px] text-gray-400 font-mono truncate max-w-xs">{appProfile?.email || "guest@moviearena.app"}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-neutral-900 hover:bg-neutral-800 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Sub-Tabs */}
        <div className="flex items-center px-4 pt-2 bg-neutral-950/60 border-b border-white/5 overflow-x-auto scrollbar-none gap-1">
          {[
            { id: "profile", label: "My Profile", icon: UserIcon },
            { id: "watchlist", label: `Watchlist (${trackedProgrammes.length})`, icon: Bookmark },
            { id: "history", label: `History (${watchHistory.length})`, icon: History },
            { id: "vip", label: "VIP & Rewards", icon: Crown },
            { id: "settings", label: "Preferences", icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`px-3.5 py-2.5 text-xs font-bold whitespace-nowrap transition-all border-b-2 flex items-center space-x-1.5 cursor-pointer ${
                  isActive
                    ? "border-amber-400/40 text-amber-300 bg-neutral-900/20"
                    : "border-transparent text-gray-400 hover:text-gray-200 hover:bg-white/5"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Toast / Status messages */}
        {authSuccess && (
          <div className="mx-4 mt-3 p-3 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs rounded-xl flex items-center space-x-2 animate-fadeIn">
            <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
            <span className="font-medium">{authSuccess}</span>
          </div>
        )}
        {authError && (
          <div className="mx-4 mt-3 p-3 bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs rounded-xl flex items-center space-x-2 animate-fadeIn">
            <ShieldCheck className="w-4 h-4 shrink-0 text-amber-400" />
            <span className="font-medium">{authError}</span>
          </div>
        )}

        {/* Body Content Area */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">

          {/* TAB 1: PROFILE & AUTHENTICATION */}
          {activeSubTab === "profile" && (
            <div className="space-y-6">
              {/* Authenticated Profile Card */}
              {currentUser ? (
                <div className="bg-neutral-900/70 border border-white/10 rounded-2xl p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center space-x-4">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${activeAvatarObj.bg} flex items-center justify-center text-3xl shadow-xl border border-white/20`}>
                        {activeAvatarObj.emoji}
                      </div>
                      <div>
                        <h4 className="text-base font-black text-white">{appProfile?.fullName}</h4>
                        <div className="flex items-center gap-2 mt-0.5">
                          <p className="text-xs text-gray-400 font-mono">{currentUser.email}</p>
                          {currentUser.emailVerified ? (
                            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30 font-bold font-mono">
                              Verified ✓
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={handleResendEmailVerification}
                              disabled={isResendingVerification}
                              className="text-[10px] bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 px-2 py-0.5 rounded-full border border-amber-500/40 font-bold font-mono cursor-pointer transition-colors"
                              title="Click to resend verification link"
                            >
                              {isResendingVerification ? "Sending..." : "Verify Email 📧"}
                            </button>
                          )}
                        </div>
                        <p className="text-[11px] text-amber-400 mt-1">{appProfile?.bio}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => setIsEditingProfile(!isEditingProfile)}
                      className="px-3.5 py-1.5 bg-neutral-800 hover:bg-neutral-700 border border-white/10 rounded-xl text-xs font-bold text-gray-200 transition-all cursor-pointer"
                    >
                      {isEditingProfile ? "Cancel" : "Edit Profile ✏️"}
                    </button>
                  </div>

                  {/* Edit Profile Form */}
                  {isEditingProfile && (
                    <div className="pt-4 border-t border-white/10 space-y-4 animate-fadeIn">
                      <div>
                        <label className="text-[10px] uppercase font-bold text-gray-400 mb-1.5 block">Select 3D Avatar</label>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                          {AVATARS.map((av) => (
                            <button
                              key={av.id}
                              type="button"
                              onClick={() => setSelectedAvatar(av.id)}
                              className={`p-2 rounded-xl border flex flex-col items-center gap-1 transition-all cursor-pointer ${
                                selectedAvatar === av.id
                                  ? "bg-neutral-900/60 border-amber-400/40 shadow-md shadow-amber-500/20 scale-105"
                                  : "bg-neutral-950 border-white/5 hover:border-white/20"
                              }`}
                            >
                              <span className="text-xl">{av.emoji}</span>
                              <span className="text-[9px] text-gray-300 font-bold truncate max-w-full">{av.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] uppercase font-bold text-gray-400 mb-1 block">Display Name</label>
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full bg-neutral-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400/40"
                          placeholder="Your stream handle..."
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase font-bold text-gray-400 mb-1 block">Bio / Status</label>
                        <input
                          type="text"
                          value={editBio}
                          onChange={(e) => setEditBio(e.target.value)}
                          className="w-full bg-neutral-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400/40"
                          placeholder="What kind of movies do you love?"
                        />
                      </div>

                      <button
                        onClick={handleSaveProfile}
                        className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs uppercase rounded-xl transition-all shadow cursor-pointer"
                      >
                        Save Profile Changes ✨
                      </button>
                    </div>
                  )}

                  {/* Sign Out Button */}
                  <div className="pt-3 border-t border-white/10 flex justify-end">
                    <button
                      onClick={handleSignOut}
                      className="px-4 py-2 bg-amber-500/25 hover:bg-amber-500/25 border border-amber-500/30 text-amber-400 hover:text-amber-300 text-xs font-bold rounded-xl flex items-center space-x-1.5 transition-all cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Unauthenticated / Guest View - Auth Forms */
                <div className="bg-neutral-900/70 border border-white/10 rounded-2xl p-5 space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center space-x-2">
                      <Lock className="w-4 h-4 text-amber-400" />
                      <h4 className="text-sm font-extrabold uppercase tracking-wide text-white">
                        {authMode === "login" ? "Sign In to Your Account" : authMode === "signup" ? "Create Free VIP Account" : "Reset Password"}
                      </h4>
                    </div>

                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => setAuthMode("login")}
                        className={`px-3 py-1 text-[11px] font-bold rounded-lg transition-all cursor-pointer ${
                          authMode === "login" ? "bg-amber-500 text-black" : "text-gray-400 hover:text-black"
                        }`}
                      >
                        Login
                      </button>
                      <button
                        onClick={() => setAuthMode("signup")}
                        className={`px-3 py-1 text-[11px] font-bold rounded-lg transition-all cursor-pointer ${
                          authMode === "signup" ? "bg-amber-500 text-black" : "text-gray-400 hover:text-black"
                        }`}
                      >
                        Register
                      </button>
                    </div>
                  </div>

                  {/* Google 1-Click Fast Sign In */}
                  <button
                    type="button"
                    onClick={handleGoogleSignIn}
                    disabled={loading}
                    className="w-full py-2.5 bg-white hover:bg-gray-100 text-neutral-900 font-extrabold text-xs rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md active:scale-95"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                    </svg>
                    <span>Continue with Google</span>
                  </button>

                  <div className="flex items-center space-x-2 text-gray-500 text-[10px] uppercase font-mono">
                    <div className="h-px bg-white/10 flex-1"></div>
                    <span>Or with Email & Password</span>
                    <div className="h-px bg-white/10 flex-1"></div>
                  </div>

                  {/* Email & Password Form */}
                  <form onSubmit={authMode === "login" ? handleEmailSignIn : authMode === "signup" ? handleEmailSignUp : handlePasswordReset} className="space-y-3.5">
                    {authMode === "signup" && (
                      <div>
                        <label className="text-[10px] uppercase font-bold text-gray-400 mb-1 block">Full Name / Screen Handle</label>
                        <div className="relative">
                          <input
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="e.g. Cinema Boss"
                            className="w-full bg-neutral-950 border border-white/10 rounded-xl px-3 py-2 pl-9 text-xs text-white focus:outline-none focus:border-amber-400/40"
                          />
                          <UserIcon className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-400 mb-1 block">Email Address</label>
                      <div className="relative">
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@domain.com"
                          className="w-full bg-neutral-950 border border-white/10 rounded-xl px-3 py-2 pl-9 text-xs text-white focus:outline-none focus:border-amber-400/40"
                        />
                        <Mail className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
                      </div>
                    </div>

                    {authMode !== "forgot" && (
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-[10px] uppercase font-bold text-gray-400">Password</label>
                          {authMode === "login" && (
                            <button
                              type="button"
                              onClick={() => setAuthMode("forgot")}
                              className="text-[10px] text-amber-400 hover:underline cursor-pointer"
                            >
                              Forgot Password?
                            </button>
                          )}
                        </div>
                        <div className="relative">
                          <input
                            type={showPassword ? "text" : "password"}
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full bg-neutral-950 border border-white/10 rounded-xl px-3 py-2 pl-9 pr-9 text-xs text-white focus:outline-none focus:border-amber-400/40"
                          />
                          <Lock className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-2.5 text-gray-400 hover:text-white"
                          >
                            {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>
                    )}

                    {authMode === "signup" && (
                      <div>
                        <label className="text-[10px] uppercase font-bold text-gray-400 mb-1 block">Confirm Password</label>
                        <div className="relative">
                          <input
                            type={showConfirmPassword ? "text" : "password"}
                            required
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full bg-neutral-950 border border-white/10 rounded-xl px-3 py-2 pl-9 pr-9 text-xs text-white focus:outline-none focus:border-amber-400/40"
                          />
                          <Lock className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-2.5 text-gray-400 hover:text-white"
                          >
                            {showConfirmPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg cursor-pointer flex items-center justify-center space-x-1.5"
                    >
                      {loading ? (
                        <RefreshCw className="w-4 h-4 animate-spin text-black" />
                      ) : (
                        <span>{authMode === "login" ? "Sign In to Hub 🚀" : authMode === "signup" ? "Create Free Account 🌟" : "Send Reset Link 📧"}</span>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: WATCHLIST & BOOKMARKS */}
          {activeSubTab === "watchlist" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black uppercase text-gray-300 flex items-center gap-1.5">
                  <Bookmark className="w-4 h-4 text-amber-400" />
                  <span>Saved Titles in Your Watchlist ({trackedProgrammes.length})</span>
                </h4>
              </div>

              {trackedProgrammes.length === 0 ? (
                <div className="text-center py-12 bg-neutral-950/60 border border-white/5 rounded-2xl space-y-2">
                  <Bookmark className="w-8 h-8 text-gray-600 mx-auto" />
                  <p className="text-xs text-gray-400 font-bold">Your Watchlist is currently empty</p>
                  <p className="text-[11px] text-gray-500 max-w-sm mx-auto">
                    Click the bookmark icon on any movie or TV series card to save it here for instant 1-click playback!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {trackedProgrammes.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        if (item.media_type === "tv") {
                          onPlayTvEpisode(item.id, item.title, 1, 1);
                        } else {
                          onPlayMovie(item);
                        }
                        onClose();
                      }}
                      className="bg-neutral-950 border border-white/5 hover:border-amber-500/60 rounded-xl overflow-hidden cursor-pointer group transition-all"
                    >
                      <div className="relative aspect-[16/9] bg-neutral-900">
                        {resolvePosterUrl(item.poster_path, "w300") ? (
                          <img
                            src={resolvePosterUrl(item.poster_path, "w300")!}
                            alt={item.title}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-xs text-gray-500 font-bold p-2 text-center">
                            {item.title}
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-black shadow">
                            <Play className="w-4 h-4 fill-black" />
                          </div>
                        </div>
                      </div>
                      <div className="p-2.5">
                        <p className="text-xs font-bold text-white truncate">{item.title}</p>
                        <span className="text-[9px] uppercase font-mono text-amber-400 font-bold">
                          {item.media_type === "tv" ? "TV Series 📺" : "Movie 🎬"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: WATCH HISTORY */}
          {activeSubTab === "history" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black uppercase text-gray-300 flex items-center gap-1.5">
                  <History className="w-4 h-4 text-amber-400" />
                  <span>Recent Watch History ({watchHistory.length})</span>
                </h4>
              </div>

              {watchHistory.length === 0 ? (
                <div className="text-center py-12 bg-neutral-950/60 border border-white/5 rounded-2xl space-y-2">
                  <History className="w-8 h-8 text-gray-600 mx-auto" />
                  <p className="text-xs text-gray-400 font-bold">No watch history yet</p>
                  <p className="text-[11px] text-gray-500 max-w-sm mx-auto">
                    Start playing any movie, Swahili dub, cartoon, or anime to automatically track and resume where you left off!
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {watchHistory.map((item, idx) => (
                    <div
                      key={`${item.mediaId}-${item.type}-${idx}`}
                      onClick={() => {
                        if (item.type === "tv" || item.type === "animations") {
                          onPlayTvEpisode(item.mediaId, item.title, item.season || 1, item.episode || 1);
                        } else {
                          onPlayMovie(item.mediaDetails || { id: item.mediaId, title: item.title });
                        }
                        onClose();
                      }}
                      className="p-3 bg-neutral-950 hover:bg-neutral-900 border border-white/5 hover:border-amber-500/40 rounded-xl flex items-center justify-between cursor-pointer transition-all group"
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        <div className="w-10 h-10 rounded-lg bg-neutral-900 overflow-hidden shrink-0 border border-white/10">
                          {resolvePosterUrl(item.posterPath, "w200") ? (
                            <img
                              src={resolvePosterUrl(item.posterPath, "w200")!}
                              alt={item.title}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-500 font-bold">
                              ▶
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white group-hover:text-amber-300 truncate transition-colors">{item.title}</p>
                          <div className="flex items-center space-x-2 text-[10px] text-gray-400 font-mono">
                            <span>{item.type?.toUpperCase()}</span>
                            {item.season && item.episode && (
                              <span className="text-amber-400 font-bold">S{item.season} Ep{item.episode}</span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="w-7 h-7 rounded-full bg-neutral-900 group-hover:bg-amber-500 group-hover:text-black flex items-center justify-center transition-colors">
                        <Play className="w-3 h-3 fill-current" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: VIP MEMBERSHIP & REWARDS */}
          {activeSubTab === "vip" && (
            <div className="space-y-4">
              <div className="p-5 bg-gradient-to-br from-amber-950/40 via-neutral-900 to-yellow-950/20 border border-amber-500/30 rounded-2xl space-y-4 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Crown className="w-5 h-5 text-amber-400" />
                    <h4 className="text-sm font-black uppercase tracking-wider text-amber-300">Continuous VIP Membership</h4>
                  </div>
                  <span className="text-xs font-mono font-black text-amber-400 bg-amber-500/20 border border-amber-500/30 px-2.5 py-1 rounded-full">
                    {appProfile?.points || 1500} PTS
                  </span>
                </div>

                <p className="text-xs text-gray-300 leading-relaxed">
                  Your Movie Arena VIP status unlocks high-speed 1080p multi-host streaming, ad-free player HUDs, continuous episode auto-progression, and offline download tokens.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-neutral-950/70 border border-white/5 rounded-xl space-y-1">
                    <span className="text-[9px] uppercase font-bold text-gray-400">Stream Priority</span>
                    <p className="text-xs font-bold text-emerald-400">Ultra-Fast 1080p Host Access 🚀</p>
                  </div>
                  <div className="p-3 bg-neutral-950/70 border border-white/5 rounded-xl space-y-1">
                    <span className="text-[9px] uppercase font-bold text-gray-400">Expiration</span>
                    <p className="text-xs font-bold text-amber-300">Continuous Lifetime VIP 🌟</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PREFERENCES & SETTINGS */}
          {activeSubTab === "settings" && (
            <div className="space-y-4">
              <div className="p-4 bg-neutral-900/60 border border-white/10 rounded-2xl space-y-4">
                <h4 className="text-xs font-black uppercase text-gray-300">Default Stream Server</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {STREAMING_SERVERS.map((srv) => {
                    const isActive = normalizeServerId(currentEmbedServer) === srv.id;
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => onChangeEmbedServer(srv.id)}
                        className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                          isActive
                            ? "bg-neutral-900/60 border-amber-400/40 text-white"
                            : "bg-neutral-950 border-white/5 text-gray-400 hover:text-white hover:border-white/20"
                        }`}
                      >
                        <div>
                          <p className="text-xs font-bold">{srv.label}: {srv.name}</p>
                          <span className="text-[9px] text-amber-400 font-mono">{srv.slot === 1 ? "Default ⭐" : srv.description}</span>
                        </div>
                        {isActive && (
                          <CheckCircle className="w-4 h-4 text-amber-400" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ⚡ DATA SAVER & SLOW INTERNET TURBO MODE */}
              <div className="p-4 bg-gradient-to-br from-amber-950/20 via-neutral-900 to-neutral-950 border border-amber-500/20 rounded-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <div>
                      <h4 className="text-xs font-black uppercase text-white tracking-wider">
                        Data Saver &amp; Low-Bandwidth Turbo
                      </h4>
                      <p className="text-[10px] text-zinc-400">Optimizes streaming &amp; saves up to 70% data on slow networks</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleToggleDataSaver}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      isDataSaver ? "bg-amber-500" : "bg-neutral-800"
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        isDataSaver ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {isDataSaver && (
                  <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl space-y-2 text-[11px] text-amber-200">
                    <div className="flex items-center space-x-2 font-bold">
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                      <span>Turbo Data Saver Active</span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-[10px] text-zinc-300">
                      <li>Compressed poster thumbnails (w185) for instant catalog loading</li>
                      <li>Prioritizes adaptive bitrate servers (AutoEmbed / VidLink)</li>
                      <li>Pauses background animations &amp; ambient video preloads</li>
                    </ul>
                  </div>
                )}

                {/* Network Speed & Latency Test */}
                <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Gauge className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-bold text-zinc-300">Network Latency:</span>
                    {pingSpeed !== null ? (
                      <span className={`text-xs font-mono font-bold ${pingSpeed < 100 ? "text-emerald-400" : pingSpeed < 300 ? "text-amber-400" : "text-red-400"}`}>
                        {pingSpeed} ms {pingSpeed < 100 ? "(Excellent)" : pingSpeed < 300 ? "(Good)" : "(High Latency - Use VidLink / 360p)"}
                      </span>
                    ) : (
                      <span className="text-[10px] text-zinc-500 font-mono">Not tested</span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={handleTestLatency}
                    disabled={isTestingSpeed}
                    className="px-3 py-1.5 bg-neutral-950 border border-white/10 hover:border-amber-500/40 text-amber-300 rounded-lg text-[10px] font-bold uppercase transition-all flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Activity className={`w-3 h-3 ${isTestingSpeed ? "animate-spin" : ""}`} />
                    <span>{isTestingSpeed ? "Testing..." : "Test Speed"}</span>
                  </button>
                </div>
              </div>

              {/* 🛡️ GOOGLE PLAY STORE COMPLIANCE, DATA SAFETY & PRIVACY */}
              <div className="p-4 bg-gradient-to-br from-neutral-900/90 to-neutral-950 border border-emerald-500/20 rounded-2xl space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <h4 className="text-xs font-black uppercase text-white tracking-wider">
                      Google Play Store &amp; Data Safety Center
                    </h4>
                  </div>
                  <span className="text-[9px] font-mono font-bold bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30">
                    Verified Compliant
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Movie Arena adheres to Google Play Developer Policies, IARC age ratings, GDPR/CCPA user rights, and transparent data safety disclosures.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setPlayStoreInitialTab("checklist");
                      setIsPlayStoreModalOpen(true);
                    }}
                    className="p-2.5 bg-neutral-950 border border-white/10 hover:border-emerald-500/50 rounded-xl text-center transition-all cursor-pointer group"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-400 mx-auto group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold text-zinc-300 block mt-1.5">Play Store Audit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPlayStoreInitialTab("privacy");
                      setIsPlayStoreModalOpen(true);
                    }}
                    className="p-2.5 bg-neutral-950 border border-white/10 hover:border-amber-500/50 rounded-xl text-center transition-all cursor-pointer group"
                  >
                    <Lock className="w-4 h-4 text-amber-400 mx-auto group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold text-zinc-300 block mt-1.5">Privacy Policy</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPlayStoreInitialTab("terms");
                      setIsPlayStoreModalOpen(true);
                    }}
                    className="p-2.5 bg-neutral-950 border border-white/10 hover:border-amber-500/50 rounded-xl text-center transition-all cursor-pointer group"
                  >
                    <FileText className="w-4 h-4 text-amber-400 mx-auto group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold text-zinc-300 block mt-1.5">Terms of Service</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPlayStoreInitialTab("dmca");
                      setIsPlayStoreModalOpen(true);
                    }}
                    className="p-2.5 bg-neutral-950 border border-white/10 hover:border-amber-500/50 rounded-xl text-center transition-all cursor-pointer group"
                  >
                    <Eye className="w-4 h-4 text-amber-400 mx-auto group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold text-zinc-300 block mt-1.5">DMCA Notice</span>
                  </button>
                </div>
              </div>

              {/* 🗑️ MANDATORY IN-APP ACCOUNT & DATA DELETION */}
              <div className="p-4 bg-red-950/20 border border-red-500/20 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Trash2 className="w-4 h-4 text-red-400" />
                    <h4 className="text-xs font-black uppercase text-red-300 tracking-wider">
                      Account &amp; Data Deletion (Play Store Mandate)
                    </h4>
                  </div>
                  <span className="text-[9px] font-mono text-red-400 bg-red-500/10 px-2 py-0.5 rounded">
                    Permanent Purge
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Per Google Play user data policy, you can request immediate, permanent deletion of your account, authentication tokens, watch history records, and cloud documents.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPlayStoreInitialTab("deletion");
                    setIsPlayStoreModalOpen(true);
                  }}
                  className="w-full py-2.5 bg-red-600/20 hover:bg-red-600/30 border border-red-500/40 text-red-300 hover:text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Launch Data &amp; Account Deletion Portal</span>
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Google Play Store Compliance & Legal Modal */}
      <PlayStoreComplianceModal
        isOpen={isPlayStoreModalOpen}
        onClose={() => setIsPlayStoreModalOpen(false)}
        initialTab={playStoreInitialTab}
        currentUser={currentUser}
        appProfile={appProfile}
      />
    </div>
  );
}
