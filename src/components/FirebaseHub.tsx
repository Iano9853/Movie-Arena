import React, { useState, useEffect, useRef } from "react";
import { 
  User as UserIcon, 
  Lock, 
  Eye, 
  EyeOff, 
  Mail, 
  Phone, 
  LogOut, 
  Plus, 
  Trash, 
  Check, 
  Users, 
  Coins, 
  Clock, 
  ShieldAlert, 
  Flame, 
  Upload, 
  MessageSquare, 
  Tv, 
  Link, 
  AlertTriangle, 
  Bot, 
  Video, 
  Sparkles, 
  Activity, 
  Play, 
  X, 
  FileCode,
  CheckCircle,
  HelpCircle,
  FolderHeart
} from "lucide-react";
import { auth, db, googleProvider } from "../lib/firebase";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  sendEmailVerification,
  updatePassword,
  updateProfile,
  onAuthStateChanged
} from "firebase/auth";
import { safeCopyText, signInWithGoogleAdaptive, formatAuthErrorMessage, getAppOrigin, getValidIdToken } from "../lib/safeWeb";
import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  collection, 
  addDoc, 
  getDocs, 
  onSnapshot, 
  query, 
  where, 
  deleteDoc, 
  serverTimestamp, 
  arrayUnion, 
  arrayRemove,
  orderBy,
  limit
} from "firebase/firestore";
import { logFirestoreError, OperationType } from "../lib/firebaseErrors";
import { UserProfile, Playlist, MoviePlaylist, CouplingRoom, PaymentVerification, SupportTicket, Song, Movie, LocalMovie } from "../types";

interface FirebaseHubProps {
  onPlaySong: (song: Song) => void;
  onPlayMovie: (movie: any) => void;
  songsList: Song[];
  moviesList: any[];
  onProfileSync?: (profile: UserProfile | null) => void;
  showInlineAuthOnly?: boolean;
}

export default function FirebaseHub({ onPlaySong, onPlayMovie, songsList, moviesList, onProfileSync, showInlineAuthOnly }: FirebaseHubProps) {
  // Authentication states
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  const changeProfileAndSync = (newProfile: UserProfile | null) => {
    setProfile(newProfile);
    if (onProfileSync) {
      onProfileSync(newProfile);
    }
  };
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup" | "forgot">("login");
  
  // Input fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [signupRole, setSignupRole] = useState<"customer" | "employee">("customer");
  
  // UI indicators
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Playlists States
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [newPlaylistName, setNewPlaylistName] = useState("");
  const [moviePlaylists, setMoviePlaylists] = useState<MoviePlaylist[]>([]);
  const [newMoviePlaylistName, setNewMoviePlaylistName] = useState("");

  // MPESA Screenshots and Payment
  const [amountPaid, setAmountPaid] = useState("250");
  const [screenshotBase64, setScreenshotBase64] = useState<string | null>(null);
  const [isUploadingPayment, setIsUploadingPayment] = useState(false);

  // Coupling State
  const [rooms, setRooms] = useState<CouplingRoom[]>([]);
  const [activeRoom, setActiveRoom] = useState<CouplingRoom | null>(null);
  const [joiningRoomId, setJoiningRoomId] = useState("");
  const [selectedHostMovie, setSelectedHostMovie] = useState<any>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCopyLink = async (roomId: string) => {
    const inviteUrl = `${getAppOrigin()}/?room=${roomId}`;
    const ok = await safeCopyText(inviteUrl);
    if (ok) {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  const handleAutoJoinRoom = async (roomId: string) => {
    if (!roomId || !roomId.trim()) return;
    try {
      const dSnap = await getDoc(doc(db, "rooms", roomId.trim()));
      if (dSnap.exists()) {
        const roomData = dSnap.data() as CouplingRoom;
        const updatedMembers = [...(roomData.members || [])];
        const userEmail = profile?.email || auth.currentUser?.email || "Viewer Member";
        if (!updatedMembers.includes(userEmail)) {
          updatedMembers.push(userEmail);
        }
        await updateDoc(doc(db, "rooms", roomId.trim()), { members: updatedMembers });
        
        onSnapshot(doc(db, "rooms", roomId.trim()), (snap) => {
          if (snap.exists()) {
            const currentRoomState = { id: snap.id, ...snap.data() } as CouplingRoom;
            setActiveRoom(currentRoomState);
          }
        }, (err) => {
          console.error("Coupled room snapshot error:", err);
        });
        
        // Remove room query parameter to clean up browser address bar
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    } catch (e: any) {
      console.warn("Auto room joining deferred:", e.message);
    }
  };

  useEffect(() => {
    if (profile) {
      const params = new URLSearchParams(window.location.search);
      const urlRoomId = params.get("room");
      if (urlRoomId && !activeRoom) {
        handleAutoJoinRoom(urlRoomId);
      }
    }
  }, [profile]);
  
  // Help Tickets
  const [supportMessage, setSupportMessage] = useState("");
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [aiDrafts, setAiDrafts] = useState<{[key: string]: string}>({});
  const [draftingTicketId, setDraftingTicketId] = useState<string | null>(null);

  // Admin section details
  const [adminUsers, setAdminUsers] = useState<UserProfile[]>([]);
  const [adminPayments, setAdminPayments] = useState<PaymentVerification[]>([]);
  const [adminTickets, setAdminTickets] = useState<SupportTicket[]>([]);
  const [employeeCount, setEmployeeCount] = useState(0);
  const [showUsersAudit, setShowUsersAudit] = useState(false);
  const [confirmFireUid, setConfirmFireUid] = useState<string | null>(null);
  const [confirmBackupZip, setConfirmBackupZip] = useState(false);
  const [isDownloadingZip, setIsDownloadingZip] = useState(false);
  const [dbError, setDbError] = useState<string | null>(null);

  // Sync Timer for rooms
  const syncTimerRef = useRef<any>(null);

  // Current logged in user profile sync listener
  useEffect(() => {
    let activeUnsubs: Array<() => void> = [];
    const cleanupSnapshotListeners = () => {
      activeUnsubs.forEach((fn) => {
        try { fn(); } catch {}
      });
      activeUnsubs = [];
    };

    let isEffectDisposed = false;

    const unsubAuth = onAuthStateChanged(auth, async (currUser) => {
      cleanupSnapshotListeners();
      if (isEffectDisposed) return;

      if (currUser) {
        const isPasswordProvider = currUser.providerData.some(p => p.providerId === "password");
        if (isPasswordProvider && !currUser.emailVerified) {
          setUser(null);
          changeProfileAndSync(null);
          setPlaylists([]);
          setMoviePlaylists([]);
          setRooms([]);
          setTickets([]);
          return;
        }
        setUser(currUser);
        // Enforce verified admin claim logic
        const emailLower = currUser.email?.toLowerCase() || "";
        const isAdminAccount = currUser.emailVerified && (emailLower === "mutindiian16@gmail.com" || emailLower === "mutinditechnologies@gmail.com");
        const userRef = doc(db, "users", currUser.uid);
        
        // Check and update device session limit safely ONCE upon login
        try {
          const userSnap = await getDoc(userRef);
          if (userSnap.exists()) {
            const data = userSnap.data();
            const currentDeviceId = navigator.userAgent;
            let activeDevices = data.activeDevices || [];
            if (!activeDevices.includes(currentDeviceId)) {
              if (activeDevices.length >= 3) {
                activeDevices.shift(); // Remove oldest
              }
              activeDevices.push(currentDeviceId);
              await updateDoc(userRef, { activeDevices });
            }
          }
        } catch (deviceErr) {
          logFirestoreError(deviceErr, OperationType.UPDATE, `users/${currUser.uid}`);
        }

        if (isEffectDisposed) return;

        // Sync user profile document from Firestore with robust error handler
        const unsubDoc = onSnapshot(userRef, (snap) => {
          if (snap.exists()) {
            const data = snap.data() as UserProfile;
            changeProfileAndSync({ ...data, uid: currUser.uid });
            setPlaylists(data.playlists || []);
            setMoviePlaylists(data.moviePlaylists || []);
          } else {
            // Document does not exist yet (create default profile)
            const resolvedRole = isAdminAccount ? "admin" : signupRole;
            const newProfile: UserProfile = {
              uid: currUser.uid,
              fullName: currUser.displayName || "Movie Arena Streamer",
              email: currUser.email || "",
              phone: "",
              role: resolvedRole,
              subscriptionType: "trial",
              status: resolvedRole === "admin" ? "active" : (resolvedRole === "employee" ? "pending_approval" : "active"),
              trialExpiry: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
              premiumExpiry: "",
              points: 10,
              playlists: [],
              moviePlaylists: [],
              favorites: [],
              activeDevices: [navigator.userAgent]
            };
            setDoc(userRef, newProfile).catch(e => logFirestoreError(e, OperationType.CREATE, `users/${currUser.uid}`));
            changeProfileAndSync(newProfile);
          }
        }, (err) => {
          logFirestoreError(err, OperationType.GET, `users/${currUser.uid}`);
          setDbError("Database is registering or is offline. Offline listening and anonymous modes remain fully functional!");
        });

        // Load active Room List with robust error handler
        const unsubRooms = onSnapshot(query(collection(db, "rooms"), orderBy("updatedAt", "desc"), limit(20)), (snap) => {
          const list: CouplingRoom[] = [];
          snap.forEach((d) => list.push({ id: d.id, ...d.data() } as CouplingRoom));
          setRooms(list);
        }, (err) => {
          logFirestoreError(err, OperationType.LIST, "rooms");
        });

        // Load User tickets with robust error handler
        const unsubTickets = onSnapshot(
          query(collection(db, "support"), where("userUid", "==", currUser.uid)),
          (snap) => {
            const list: SupportTicket[] = [];
            snap.forEach((d) => list.push({ id: d.id, ...d.data() } as SupportTicket));
            setTickets(list);
          },
          (err) => {
            logFirestoreError(err, OperationType.LIST, "support");
          }
        );

        activeUnsubs.push(unsubDoc, unsubRooms, unsubTickets);
      } else {
        setUser(null);
        changeProfileAndSync(null);
        setPlaylists([]);
        setMoviePlaylists([]);
        setRooms([]);
        setTickets([]);
      }
    });

    return () => {
      isEffectDisposed = true;
      cleanupSnapshotListeners();
      unsubAuth();
    };
  }, []);

  // Periodic heartbeat to maintain active visitor statistics in Firestore
  useEffect(() => {
    if (!user) return;
    const updateActiveHeartbeat = async () => {
      try {
        const userRef = doc(db, "users", user.uid);
        await updateDoc(userRef, { lastActiveAt: new Date().toISOString() });
      } catch (err) {
        // Silent catch for background heartbeat
      }
    };
    updateActiveHeartbeat();
    const interval = setInterval(updateActiveHeartbeat, 60 * 1000); // 1 minute interval
    return () => clearInterval(interval);
  }, [user]);

  // Load Admin/Staff lists with robust error handlers
  useEffect(() => {
    if (profile?.role === "admin") {
      const unsubUsers = onSnapshot(collection(db, "users"), (snap) => {
        const list: UserProfile[] = [];
        let employees = 0;
        snap.forEach((d) => {
          const u = { uid: d.id, ...d.data() } as UserProfile;
          list.push(u);
          if (u.role === "employee" && u.status === "active") employees++;
        });
        setAdminUsers(list);
        setEmployeeCount(employees);
      }, (err) => {
        logFirestoreError(err, OperationType.LIST, "users");
      });

      const unsubPayments = onSnapshot(collection(db, "payments"), (snap) => {
        const list: PaymentVerification[] = [];
        snap.forEach((d) => list.push({ id: d.id, ...d.data() } as PaymentVerification));
        setAdminPayments(list);
      }, (err) => {
        logFirestoreError(err, OperationType.LIST, "payments");
      });

      const unsubTickets = onSnapshot(collection(db, "support"), (snap) => {
        const list: SupportTicket[] = [];
        snap.forEach((d) => list.push({ id: d.id, ...d.data() } as SupportTicket));
        setAdminTickets(list);
      }, (err) => {
        logFirestoreError(err, OperationType.LIST, "support");
      });

      return () => {
        unsubUsers();
        unsubPayments();
        unsubTickets();
      };
    } else if (profile?.role === "employee") {
      // Employees sync support tickets assigned to them with robust error handler
      const unsubEmpTickets = onSnapshot(
        query(collection(db, "support"), where("assignedToUid", "==", profile.uid)),
        (snap) => {
          const list: SupportTicket[] = [];
          snap.forEach((d) => list.push({ id: d.id, ...d.data() } as SupportTicket));
          setAdminTickets(list);
        },
        (err) => {
          logFirestoreError(err, OperationType.LIST, "support");
        }
      );
      return () => unsubEmpTickets();
    }
  }, [profile]);

  // Handle User Registration -> Email Verification Mandatory
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);

    try {
      const cleanEmail = email.trim();
      const userCredential = await createUserWithEmailAndPassword(auth, cleanEmail, password);
      const currUser = userCredential.user;

      if (fullName.trim()) {
        try {
          await updateProfile(currUser, { displayName: fullName.trim() });
        } catch (_) {}
      }

      try {
        await sendEmailVerification(currUser);
      } catch (verErr) {
        console.warn("Verification email notice:", verErr);
      }

      // Generate customized code for staff
      const generatedCode = signupRole === "employee" ? `ARENA-STAFF-${Math.random().toString(36).substring(2,6).toUpperCase()}` : "";

      const defaultProfile: UserProfile = {
        uid: currUser.uid,
        fullName: fullName.trim() || "VIP Guest",
        email: cleanEmail,
        phone: phone,
        role: signupRole,
        subscriptionType: "trial",
        status: signupRole === "employee" ? "pending_approval" : "active",
        trialExpiry: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        premiumExpiry: "",
        points: signupRole === "employee" ? 0 : 20,
        referralCode: generatedCode,
        referredBy: referralCode || "",
        playlists: [],
        moviePlaylists: [],
        favorites: [],
        activeDevices: [navigator.userAgent]
      };

      await setDoc(doc(db, "users", currUser.uid), defaultProfile);
      await signOut(auth);
      changeProfileAndSync(null);

      setSuccessMsg(
        signupRole === "employee"
          ? "Application submitted! Please verify your email address first, then sign in once approved."
          : "Account created! Please click the verification link sent to your email before logging in."
      );
      
      // Clear password fields and switch to login
      setPassword("");
      setConfirmPassword("");
      setAuthMode("login");
    } catch (err: any) {
      setError(formatAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // Login handler -> Strict Email Verification Check
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      const res = await signInWithEmailAndPassword(auth, email.trim(), password);
      await res.user.reload();
      if (!res.user.emailVerified) {
        await signOut(auth);
        setError("Email not verified yet! Please check your inbox and spam folder, click your verification link, and then log in.");
        return;
      }
      setSuccessMsg("Logged in successfully!");
      setShowAuthModal(false);
    } catch (err: any) {
      setError(formatAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    try {
      const { redirected } = await signInWithGoogleAdaptive(auth, googleProvider);
      if (redirected) {
        setSuccessMsg("Opening Google Sign-In...");
        return;
      }
      setSuccessMsg("Signed in with Google successfully!");
      setShowAuthModal(false);
    } catch (err: any) {
      setError(formatAuthErrorMessage(err));
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      setError("Please input your email first.");
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email.trim().toLowerCase());
      setSuccessMsg("Secure password reset link dispatched to your inbox!");
    } catch (err: any) {
      setError(formatAuthErrorMessage(err));
    }
  };

  // Subscription calculation remaining days
  const getSubscriptionStatus = () => {
    if (!profile) return { status: "Guest", daysLeft: 0 };
    if (profile.role === "admin") return { status: "Universal Controller", daysLeft: 9999 };
    if (profile.role === "employee" && profile.status === "active") return { status: "Active Staff Premium Pass", daysLeft: 300 };

    const now = Date.now();
    
    // Check Premium Expiry
    if (profile.premiumExpiry) {
      const premExp = new Date(profile.premiumExpiry).getTime();
      if (premExp > now) {
        return { status: "Premium Active 💎", daysLeft: Math.ceil((premExp - now) / (1000 * 60 * 60 * 24)) };
      }
    }

    // Check Trial Expiry
    if (profile.trialExpiry) {
      const trialExp = new Date(profile.trialExpiry).getTime();
      if (trialExp > now) {
        return { status: "Trail Mode 🌟", daysLeft: Math.ceil((trialExp - now) / (1000 * 60 * 60 * 24)) };
      }
    }

    return { status: "Expired / Manual MPESA Renewal Mandatory 🚧", daysLeft: 0 };
  };

  // Upload MPESA payment details and Screenshot base64
  const handlePaymentScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshotBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!screenshotBase64) {
      setError("Please attach payment screenshot.");
      return;
    }
    setIsUploadingPayment(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const pRef = collection(db, "payments");
      await addDoc(pRef, {
        userUid: profile?.uid,
        userName: profile?.fullName,
        userEmail: profile?.email,
        amountPaid: parseFloat(amountPaid) || 250,
        screenshotUrl: screenshotBase64,
        status: "pending",
        createdAt: new Date().toISOString()
      });
      setSuccessMsg("Screenshot uploaded successfully! Admin will verify and restore premium access within minutes.");
      setScreenshotBase64(null);
    } catch (err: any) {
      setError(err?.message || "Failed to upload payment receipt.");
    } finally {
      setIsUploadingPayment(false);
    }
  };

  // Interactive Playlists creation
  const handleCreatePlaylist = async () => {
    if (!profile) return;
    if (playlists.length >= 8) {
      setError("Maximum of 8 custom playlists is supported.");
      return;
    }
    if (!newPlaylistName.trim()) return;

    const updated = [...playlists, { id: Math.random().toString(36).substring(5), name: newPlaylistName, songs: [] }];
    await updateDoc(doc(db, "users", profile.uid), { playlists: updated });
    setNewPlaylistName("");
  };

  const handleCreateMoviePlaylist = async () => {
    if (!profile) return;
    if (moviePlaylists.length >= 3) {
      setError("Maximum of 3 custom movie lists is supported.");
      return;
    }
    if (!newMoviePlaylistName.trim()) return;

    const updated = [...moviePlaylists, { id: Math.random().toString(36).substring(5), name: newMoviePlaylistName, movies: [] }];
    await updateDoc(doc(db, "users", profile.uid), { moviePlaylists: updated });
    setNewMoviePlaylistName("");
  };

  // Playlists Modification
  const handleAddSongToPlaylist = async (playlistId: string, song: Song) => {
    if (!profile) return;
    const target = playlists.find(p => p.id === playlistId);
    if (target && target.songs.length >= 250) {
      setError("Each music playlist is capped at 250 songs.");
      return;
    }
    const updated = playlists.map(p => {
      if (p.id === playlistId) {
        const index = p.songs.findIndex(s => s.id === song.id);
        if (index === -1) {
          return { ...p, songs: [...p.songs, song] };
        }
      }
      return p;
    });
    await updateDoc(doc(db, "users", profile.uid), { playlists: updated });
  };

  const handleRemoveSongFromPlaylist = async (playlistId: string, songId: string) => {
    if (!profile) return;
    const updated = playlists.map(p => {
      if (p.id === playlistId) {
        return { ...p, songs: p.songs.filter(s => s.id !== songId) };
      }
      return p;
    });
    await updateDoc(doc(db, "users", profile.uid), { playlists: updated });
  };

  const handleDeletePlaylist = async (playlistId: string) => {
    if (!profile) return;
    const updated = playlists.filter(p => p.id !== playlistId);
    await updateDoc(doc(db, "users", profile.uid), { playlists: updated });
  };

  // --- Realtime Watching coupling room logic ---
  const handleCreateRoom = async (media: any, type: "movie" | "tv") => {
    if (!profile) {
      setError("Please sign in to launch watcher sync node.");
      return;
    }
    try {
      const roomRef = doc(collection(db, "rooms"));
      const newRoom: CouplingRoom = {
        id: roomRef.id,
        hostUid: profile.uid,
        hostName: profile.fullName,
        mediaId: String(media.id || "unknown"),
        mediaType: type,
        title: media.title || media.name || "Cinema Showcase",
        playbackState: "paused",
        currentTime: 0,
        updatedAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        members: [profile.fullName]
      };
      await setDoc(roomRef, newRoom);
      setActiveRoom(newRoom);
      setSuccessMsg(`Synchronized room created! Share code: ${roomRef.id}`);
    } catch (e: any) {
      logFirestoreError(e, OperationType.CREATE, "rooms");
      setError("Failed creating room: " + (e?.message || "Database error"));
    }
  };

  const handleJoinRoom = async () => {
    if (!joiningRoomId.trim()) return;
    try {
      const dSnap = await getDoc(doc(db, "rooms", joiningRoomId.trim()));
      if (dSnap.exists()) {
        const roomData = dSnap.data() as CouplingRoom;
        const updatedMembers = [...(roomData.members || [])];
        if (profile && !updatedMembers.includes(profile.fullName)) {
          updatedMembers.push(profile.fullName);
        }
        await updateDoc(doc(db, "rooms", joiningRoomId.trim()), { members: updatedMembers });
        
        // Setup Firestore listener to update playing screen on deviation
        onSnapshot(doc(db, "rooms", joiningRoomId.trim()), (snap) => {
          if (snap.exists()) {
            const currentRoomState = { id: snap.id, ...snap.data() } as CouplingRoom;
            setActiveRoom(currentRoomState);
          }
        }, (err) => {
          logFirestoreError(err, OperationType.GET, `rooms/${joiningRoomId.trim()}`);
        });
        setSuccessMsg(`Successfully connected to ${roomData.hostName}'s Coupled Room!`);
      } else {
        setError("Sync room not found.");
      }
    } catch (e: any) {
      setError("Room join error: " + (e?.message || "Connection failed"));
    }
  };

  const handleLeaveRoom = () => {
    setActiveRoom(null);
  };

  const handleSyncStateObj = async (isPlaying: boolean, time: number) => {
    if (!activeRoom || activeRoom.hostUid !== profile?.uid) return;
    await updateDoc(doc(db, "rooms", activeRoom.id), {
      playbackState: isPlaying ? "playing" : "paused",
      currentTime: time,
      updatedAt: new Date().toISOString()
    });
  };

  // Support Tickets Complaining and Gemini AI Auto-Responses
  const handleAddTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportMessage.trim()) return;
    try {
      await addDoc(collection(db, "support"), {
        userUid: auth.currentUser?.uid || profile?.uid,
        userEmail: profile?.email,
        message: supportMessage,
        status: "open",
        assignedToUid: profile?.assignedStaffUid || "admin",
        createdAt: new Date().toISOString()
      });
      setSupportMessage("");
      setSuccessMsg("Support agent notified successfully! Your custom advisor will reply shortly.");
    } catch (e: any) {
      logFirestoreError(e, OperationType.CREATE, "support");
      setError("Failed to submit support ticket. Please try again.");
    }
  };

  // Staff analysis & drafting using Gemini SDK client
  const handleDraftAiSupportResponse = async (ticket: SupportTicket) => {
    setDraftingTicketId(ticket.id);
    try {
      const idToken = await getValidIdToken(auth);
      if (!idToken) {
        setAiDrafts(prev => ({ ...prev, [ticket.id]: "Hello! We have checked your account and refreshed your stream access. Please reload your theater screen!" }));
        return;
      }
      const res = await fetch("/api/ai/draft-response", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`
        },
        body: JSON.stringify({ message: ticket.message, userEmail: ticket.userEmail })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const resData = await res.json();
      setAiDrafts(prev => ({ ...prev, [ticket.id]: resData.draft || "Hello dear! We have checked your billing, and reinstated your premium channel manually. Feel cozy watching!" }));
    } catch (e) {
       setAiDrafts(prev => ({ ...prev, [ticket.id]: "Hello! Rest assured, we have addressed your player loading problem. Try reloading your premium panel now!" }));
    } finally {
      setDraftingTicketId(null);
    }
  };

  const handleReplyTicket = async (ticketId: string, replyText: string) => {
    try {
      await updateDoc(doc(db, "support", ticketId), {
        response: replyText,
        status: "resolved"
      });
      setSuccessMsg("Response transmitted to client dashboard.");
    } catch (err) {
      logFirestoreError(err, OperationType.UPDATE, `support/${ticketId}`);
      setError("Could not transmit ticket response.");
    }
  };

  const handleApproveEmployee = async (empUid: string) => {
    const activeStaffCount = adminUsers.filter(u => u.role === "employee" && u.status === "active").length;
    if (activeStaffCount >= 5) {
      setError("Active employee headcount limit of 5 is already reached. Dismiss an existing staff member first.");
      return;
    }
    try {
      await updateDoc(doc(db, "users", empUid), { status: "active", subscriptionType: "premium" });
      setSuccessMsg("Approved as Staff referral manager! Premium pass activated.");
    } catch (err) {
      logFirestoreError(err, OperationType.UPDATE, `users/${empUid}`);
      setError("Could not approve employee.");
    }
  };

  const handleFireEmployee = async (empUid: string) => {
    try {
      await updateDoc(doc(db, "users", empUid), { role: "customer", status: "active", subscriptionType: "trial" });
      setConfirmFireUid(null);
      setSuccessMsg("Employee dismissed successfully. Space is now open for new staff members.");
    } catch (err) {
      logFirestoreError(err, OperationType.UPDATE, `users/${empUid}`);
      setError("Could not dismiss employee.");
    }
  };

  const handleApprovePremium = async (payment: PaymentVerification) => {
    try {
      const userRef = doc(db, "users", payment.userUid);
      const oneMonthDuration = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
      await updateDoc(userRef, { 
        subscriptionType: "premium", 
        premiumExpiry: oneMonthDuration,
        points: (profile?.points || 0) + 50
      });
      await updateDoc(doc(db, "payments", payment.id), { status: "approved" });
      setSuccessMsg("Subscribed successfully! Trial promoted to Full Premium Active.");
    } catch (err) {
      logFirestoreError(err, OperationType.UPDATE, `payments/${payment.id}`);
      setError("Could not approve payment.");
    }
  };

  const handleDownloadCodebaseZip = async () => {
    if (!auth.currentUser) {
      setError("Please sign in as a verified administrator first.");
      return;
    }
    setIsDownloadingZip(true);
    setError(null);
    try {
      const idToken = await getValidIdToken(auth);
      if (!idToken) {
        setError("Please wait for authentication to finish or sign in as a verified administrator.");
        return;
      }
      const res = await fetch("/api/admin/download-code", {
        headers: { Authorization: `Bearer ${idToken}` }
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "movie_arena_code.zip";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setConfirmBackupZip(false);
      setSuccessMsg("System codebase archive downloaded securely.");
    } catch (e: any) {
      setError("Error downloading source hub archive: " + (e?.message || "Unauthorized"));
    } finally {
      setIsDownloadingZip(false);
    }
  };

  const subState = getSubscriptionStatus();

  if (showInlineAuthOnly && !profile) {
    return (
      <div className="space-y-4 font-sans w-full">
        {error && (
          <div className="p-3 bg-red-950/25 border border-red-500/25 rounded-xl text-xs text-red-400 flex items-center space-x-2 animate-fadeIn">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 animate-pulse" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="p-3 bg-emerald-950/25 border border-emerald-500/25 rounded-xl text-xs text-emerald-400 flex items-center space-x-2 animate-fadeIn">
            <CheckCircle className="w-4 h-4 flex-shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {authMode === "forgot" ? (
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] text-gray-400 font-bold uppercase mb-1.5">Registered Email</label>
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-neutral-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-500 w-full placeholder-gray-500"
                placeholder="name@email.com"
              />
            </div>
            <button 
              type="button"
              onClick={handleForgotPassword}
              className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2.5 rounded-xl transition-all shadow-lg cursor-pointer"
            >
              Send Password Reset Link
            </button>
            <div className="text-center">
              <span onClick={() => { setError(null); setSuccessMsg(null); setAuthMode("login"); }} className="text-xs text-rose-500 hover:underline cursor-pointer">Back to Login</span>
            </div>
          </div>
        ) : (
          <form onSubmit={authMode === "signup" ? handleRegister : handleLogin} className="space-y-4 font-sans">
            
            {/* Workspace Select Portal */}
            <div className="space-y-1.5 bg-neutral-950/40 p-2.5 rounded-xl border border-white/5">
              <label className="block text-[9px] text-gray-400 font-bold uppercase tracking-wider mb-1">
                Your Role Account Profile (Choose before registration or Google Logon)
              </label>
              <div className="grid grid-cols-2 gap-2 bg-neutral-900 p-1 rounded-xl">
                <button 
                  type="button" 
                  onClick={() => setSignupRole("customer")}
                  className={`py-1.5 rounded-lg text-xs font-black transition-all ${signupRole === "customer" ? "bg-red-600 text-white" : "text-gray-400 hover:text-white"}`}
                >
                  Customer App 🍿
                </button>
                <button 
                  type="button" 
                  onClick={() => setSignupRole("employee")}
                  className={`py-1.5 rounded-lg text-xs font-black transition-all ${signupRole === "employee" ? "bg-emerald-600 text-white" : "text-gray-400 hover:text-white"}`}
                >
                  Employee Staff 📊
                </button>
              </div>
            </div>

            {authMode === "signup" && (
              <>

                <div>
                  <label className="block text-[10px] text-gray-400 font-bold uppercase mb-1.5">Full Name</label>
                  <input 
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="bg-neutral-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-500 w-full placeholder-gray-500"
                    placeholder="e.g. Amanda Mutindi"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-gray-400 font-bold uppercase mb-1.5">Phone Number</label>
                  <input 
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="bg-neutral-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-500 w-full placeholder-gray-500"
                    placeholder="e.g. +254712345678"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-[10px] text-gray-400 font-bold uppercase mb-1.5">Email Address</label>
              <input 
                type="type"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-neutral-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-500 w-full placeholder-gray-500"
                placeholder="name@gmail.com"
                required
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-[10px] text-gray-400 font-bold uppercase">Secret Password</label>
                {authMode === "login" && (
                  <span onClick={() => { setError(null); setSuccessMsg(null); setAuthMode("forgot"); }} className="text-[10px] text-rose-500 hover:underline cursor-pointer">Forgot?</span>
                )}
              </div>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-neutral-900 border border-white/10 rounded-xl px-3.5 py-2 pr-10 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-500 w-full placeholder-gray-500"
                  placeholder="••••••••••••"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {authMode === "signup" && (
              <>
                <div>
                  <label className="block text-[10px] text-gray-400 font-bold uppercase mb-1.5">Confirm Password</label>
                  <input 
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="bg-neutral-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-500 w-full placeholder-gray-500"
                    placeholder="••••••••••••"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-gray-400 font-bold uppercase mb-1.5">Referral Code (Optional)</label>
                  <input 
                    type="text"
                    value={referralCode}
                    onChange={(e) => setReferralCode(e.target.value)}
                    className="bg-neutral-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-500 w-full placeholder-gray-500"
                    placeholder="e.g. ARENA-STAFF-XM45"
                  />
                </div>
              </>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 disabled:bg-red-800 text-white text-xs font-black py-2.5 rounded-xl transition-all shadow-lg cursor-pointer flex justify-center items-center"
            >
              {loading ? "Processing..." : authMode === "signup" ? "Create Account & Start VIP Trial" : "Secure Login"}
            </button>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-white/5"></div>
              <span className="flex-shrink mx-3 text-[9px] uppercase font-mono tracking-widest text-gray-500 font-bold">or</span>
              <div className="flex-grow border-t border-white/5"></div>
            </div>

            <button 
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs font-bold py-2 rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
              </svg>
              <span>Sign In with Google</span>
            </button>

            <div className="text-center pt-2">
              <span 
                onClick={() => { setError(null); setSuccessMsg(null); setAuthMode(authMode === "signup" ? "login" : "signup"); }}
                className="text-xs text-amber-400 hover:underline cursor-pointer"
              >
                {authMode === "signup" ? "Already have an account? Log In" : "New member? Sign up & Get Trial"}
              </span>
            </div>
          </form>
        )}
      </div>
    );
  }

  return (
    <div className="w-full bg-[#05060b]/40 backdrop-blur border border-white/5 rounded-2xl p-6 shadow-2xl space-y-6">
      
      {/* Non-blocking Firestore connection status banner */}
      {dbError && (
        <div className="bg-amber-500/10 border border-amber-500/20 text-amber-200 p-3.5 rounded-xl text-xs flex items-start gap-2.5 animate-fadeIn">
          <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Database Synced:</strong> {dbError} Offline listening and anonymous theater modes are fully functional!
          </p>
        </div>
      )}
      
      {/* Top Banner Auth status bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between border-b border-white/5 pb-4 gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-tr from-amber-500 to-amber-500 rounded-full flex items-center justify-center border border-amber-400/30 shadow-lg shadow-amber-500/25">
            <UserIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-sans font-bold text-white text-base">
                {profile ? profile.fullName : "VIP Guest Watcher"}
              </h3>
              {profile?.role === "admin" && (
                <span className="px-2 py-0.5 bg-red-600/20 text-red-400 text-[9px] font-black rounded uppercase border border-red-500/20">Admin</span>
              )}
              {profile?.role === "employee" && (
                <span className="px-2 py-0.5 bg-emerald-600/20 text-emerald-400 text-[9px] font-black rounded uppercase border border-emerald-500/20 font-mono">STAFF</span>
              )}
            </div>
            <p className="text-xs text-gray-400">
              {profile ? profile.email : "Sign in to play songs, manage 8 custom playlists and Coupled Sync Rooms"}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 flex-wrap gap-2">
          {profile ? (
            <>
              {/* Point Status and days left countdown */}
              <div className="bg-neutral-900 border border-white/5 p-2 rounded-xl flex items-center space-x-4 text-xs">
                <div className="flex items-center space-x-1.5 text-amber-400 font-mono font-bold">
                  <Coins className="w-4 h-4" />
                  <span>{profile.points} VIP PTS</span>
                </div>
                <div className="w-px h-4 bg-white/10"></div>
                <div className="flex items-center space-x-1.5">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span className="text-gray-300 font-sans font-medium">{subState.status} ({subState.daysLeft} Days)</span>
                </div>
              </div>

              <button 
                onClick={() => signOut(auth)}
                className="p-2.5 bg-white/5 hover:bg-amber-500/25 hover:text-red-400 hover:border-red-500/20 rounded-xl border border-white/5 text-gray-300 text-xs font-bold transition-all flex items-center space-x-2 cursor-pointer"
                title="Log out of site"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <button 
              onClick={() => { setAuthMode("login"); setShowAuthModal(true); }}
              className="bg-red-600 hover:bg-red-700 text-white text-xs font-black px-5 py-2.5 rounded-xl shadow-lg shadow-red-700/20 transition-all flex items-center space-x-2 cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>Connect Account (Log In)</span>
            </button>
          )}
        </div>
      </div>

      {/* Playlists and Social Sync tab controls (visible if authenticated) */}
      {profile && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn">
          
          {/* Custom music playlists container */}
          <div className="bg-neutral-950/40 p-5 rounded-2xl border border-white/5 space-y-4">
            <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center space-x-2 font-display">
              <FolderHeart className="w-4 h-4 text-amber-400" />
              <span>Personal Music Playlists ({playlists.length}/8)</span>
            </h4>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Create up to 8 custom playlists with up to 250 high quality tracks each. Direct, infinite play is fully supported!
            </p>

            {playlists.length < 8 && (
              <div className="flex items-center gap-2">
                <input 
                  type="text"
                  placeholder="Insert playlist title (e.g. DJ Afro Mixes)..."
                  value={newPlaylistName}
                  onChange={(e) => setNewPlaylistName(e.target.value)}
                  className="bg-neutral-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 w-full placeholder-gray-500"
                />
                <button 
                  onClick={handleCreatePlaylist}
                  className="bg-amber-500 hover:bg-amber-600 text-black text-xs px-4 py-2 rounded-xl font-bold flex items-center space-x-1.5 transition-all cursor-pointer shadow-lg shadow-amber-500/20"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create</span>
                </button>
              </div>
            )}

            <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
              {playlists.map(p => (
                <div key={p.id} className="p-3 bg-neutral-900/60 border border-white/5 rounded-xl flex items-center justify-between">
                  <div>
                    <h5 className="text-xs font-bold text-white font-sans">{p.name}</h5>
                    <p className="text-[10px] text-gray-500">{p.songs.length} audio tracks integrated</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {p.songs.length > 0 && (
                      <button 
                        onClick={() => onPlaySong(p.songs[0])}
                        className="px-2.5 py-1.5 bg-amber-500/20 hover:bg-amber-500 text-amber-400 hover:text-white text-[10px] font-bold rounded-lg transition-all flex items-center space-x-1"
                        title="Stream entire track session"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Play Mix</span>
                      </button>
                    )}
                    <button 
                      onClick={() => handleDeletePlaylist(p.id)}
                      className="p-1.5 hover:bg-red-950/20 border border-transparent hover:border-red-500/10 rounded-lg text-gray-500 hover:text-red-400 transition-all cursor-pointer"
                      title="Delete playlist"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Social Sync watch coupling room sync */}
          <div className="bg-neutral-950/40 p-5 rounded-2xl border border-white/5 space-y-4">
            <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center space-x-2 font-display">
              <Activity className="w-4 h-4 text-amber-400" />
              <span>Coupled Real-time Synchronization (Sync-Play)</span>
            </h4>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Synchronize video playback with your partner. The host drives play/pause triggers and active timestamps; guests' player panels automatically seek within 2 seconds of the host!
            </p>

            <div className="flex gap-2">
              <input 
                type="text"
                placeholder="Insert room ID to join Coupled Watching session..."
                value={joiningRoomId}
                onChange={(e) => setJoiningRoomId(e.target.value)}
                className="bg-neutral-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 w-full placeholder-gray-500"
              />
              <button 
                onClick={handleJoinRoom}
                className="bg-amber-500 hover:bg-amber-400 text-black text-xs px-4 py-2 rounded-xl font-bold transition-all cursor-pointer shadow-lg shadow-amber-500/20"
              >
                Join Room
              </button>
            </div>

            {activeRoom ? (
              <div className="p-4 bg-amber-500/25 border border-amber-500/20 rounded-xl space-y-2.5 animate-fadeIn">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-amber-400">Successfully Joined Coupled Room!</span>
                  <button onClick={handleLeaveRoom} className="p-1 px-2.5 bg-white/5 hover:bg-red-600 hover:text-white rounded-lg text-[10px] text-gray-400 transition-all">
                    Leave
                  </button>
                </div>
                <div className="space-y-1 font-sans text-left">
                  <p className="text-xs text-white font-medium">Synced Film: {activeRoom.title}</p>
                  <p className="text-[11px] text-gray-400">Host: {activeRoom.hostName} ({activeRoom.hostUid === profile.uid ? "You" : "Viewer Member"})</p>
                  <p className="text-[11px] text-gray-400">Live Playing State: <span className="underline uppercase">{activeRoom.playbackState}</span></p>
                  <p className="text-[11px] text-gray-500">Connected members: {activeRoom.members?.join(", ") || "Alone"}</p>
                  
                  {/* Shareable Link Widget */}
                  <div className="pt-2 border-t border-white/5 mt-2 space-y-1 text-left">
                    <p className="text-[9px] font-mono text-gray-400 uppercase tracking-widest block">Invite viewers to sync:</p>
                    <div className="flex items-center space-x-1 bg-black/40 border border-white/5 rounded-lg p-1">
                      <p className="text-[10px] font-mono text-amber-400 truncate flex-grow pl-1">{getAppOrigin()}/?room={activeRoom.id}</p>
                      <button 
                        onClick={() => handleCopyLink(activeRoom.id)}
                        className="p-1 px-2.5 bg-amber-500 hover:bg-amber-400 text-white rounded-md text-[9px] font-bold transition-all flex items-center space-x-1 shrink-0 cursor-pointer"
                      >
                        {copiedLink ? <Check className="w-2.5 h-2.5" /> : <Link className="w-2.5 h-2.5" />}
                        <span>{copiedLink ? "Copied!" : "Copy"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-neutral-900/40 border border-white/5 rounded-xl space-y-3">
                <p className="text-xs text-gray-300 font-bold">Or Host a new Coupling Room directly:</p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <select 
                    className="bg-neutral-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 flex-grow"
                    onChange={(e) => {
                      const val = e.target.value;
                      const selected = moviesList.find(m => String(m.id || m.title) === val);
                      if (selected) {
                        setSelectedHostMovie(selected);
                      }
                    }}
                    defaultValue=""
                  >
                    <option value="" disabled>--- Choose Movie or Show to Host ---</option>
                    {moviesList && moviesList.map((m, idx) => (
                      <option key={`${m.id || "movie"}_${idx}`} value={m.id || m.title}>{m.title || m.name || "Untitled Video"}</option>
                    ))}
                  </select>
                  <button 
                    onClick={() => {
                      if (!selectedHostMovie) {
                        setError("Please choose a movie or show to host.");
                        return;
                      }
                      handleCreateRoom(selectedHostMovie, "movie");
                    }}
                    className="bg-amber-500 hover:bg-amber-400 text-black text-xs px-4 py-2 rounded-xl font-bold transition-all cursor-pointer shadow-lg shadow-amber-500/20 whitespace-nowrap"
                  >
                    Host Room 🎬
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      )}

      {/* Manual MPESA Billing and screenshot panel (shown for standard Customers to support trial upgrade) */}
      {profile && profile.role === "customer" && (
        <div className="border border-white/5 bg-gradient-to-tr from-neutral-950 to-neutral-900/60 p-5 rounded-2xl space-y-4">
          <div className="flex items-center space-x-2">
            <Flame className="w-5 h-5 text-amber-500 animate-pulse" />
            <h4 className="text-sm font-black text-white uppercase tracking-wider font-display">Upgrade to VIP Premium (Direct MPESA Activation)</h4>
          </div>
          <p className="text-xs text-gray-300 leading-relaxed">
            While Paystack card integration is finishing verification, you can pay directly to our registered administrator line. 
            Send exactly <strong>KES 250</strong> to MPESA receiver line: <strong className="text-emerald-400 text-sm">0113196463</strong>. 
            After paying, capture a screenshot of the MPESA message, input your paid billing, and upload below to instantly unlock Premium!
          </p>

          <form onSubmit={handleSubmitPayment} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-[10px] text-gray-400 font-bold uppercase mb-1.5">Amount Paid (KES)</label>
              <input 
                type="number"
                value={amountPaid}
                onChange={(e) => setAmountPaid(e.target.value)}
                className="bg-neutral-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 w-full"
              />
            </div>
            
            <div>
              <label className="block text-[10px] text-gray-400 font-bold uppercase mb-1.5">Attach M-Pesa Screenshot</label>
              <input 
                type="file"
                accept="image/*"
                onChange={handlePaymentScreenshotChange}
                className="bg-neutral-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-gray-400 file:bg-white/5 file:border-0 file:text-[10px] file:text-white file:px-2.5 file:py-1.5 file:rounded-lg file:mr-2 w-full hover:bg-neutral-900 cursor-pointer"
              />
            </div>

            <button 
              type="submit"
              disabled={isUploadingPayment}
              className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-800 text-white text-xs font-black py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2 shadow-lg shadow-emerald-700/20 w-full"
            >
              <Upload className="w-4 h-4" />
              <span>{isUploadingPayment ? "Submitting Request..." : "Submit Billing Receipt ✅"}</span>
            </button>
          </form>

          {screenshotBase64 && (
            <div className="mt-2 text-center">
              <span className="text-[10px] text-emerald-400 uppercase font-mono tracking-wider font-bold">Screenshot attached successfully! Ready for server verification.</span>
            </div>
          )}
        </div>
      )}

      {/* CUSTOMER SERVICE SUPPORT COMPLAINTS SYSTEM (With Gemini auto response) */}
      {profile && profile.role === "customer" && (
        <div className="bg-neutral-950/40 border border-white/5 p-5 rounded-2xl space-y-4">
          <h4 className="text-sm font-black text-white uppercase tracking-wider font-display flex items-center space-x-2">
            <MessageSquare className="w-4 h-4 text-amber-400" />
            <span>Customer Service Care Ticket Portal</span>
          </h4>
          <p className="text-[11px] text-gray-400">
            Submit your inquiries, audio issues, stream fallbacks or billing bugs. Your assigned staff companion or master admin will respond in real-time.
          </p>

          <form onSubmit={handleAddTicket} className="flex gap-2">
            <input 
              type="text"
              placeholder="State your problem here (e.g., Music player skips mix tracks or season trailer failed)..."
              value={supportMessage}
              onChange={(e) => setSupportMessage(e.target.value)}
              className="bg-neutral-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 w-full placeholder-gray-500"
            />
            <button type="submit" className="bg-amber-500 hover:bg-amber-600 text-black text-xs px-4 rounded-xl font-bold shadow-lg shadow-amber-500/10 cursor-pointer">
              Send Ticket
            </button>
          </form>

          <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
            {tickets.map(t => (
              <div key={t.id} className="p-3.5 bg-neutral-900/60 border border-white/5 rounded-xl space-y-1 font-sans">
                <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono">
                  <span>Ticket Status: <strong className={t.status === "open" ? "text-amber-400" : "text-emerald-400"}>{t.status.toUpperCase()}</strong></span>
                  <span>{new Date(t.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-xs text-gray-200 font-medium">Q: {t.message}</p>
                {t.response && (
                  <div className="p-2.5 bg-neutral-900/20 border border-amber-500/10 rounded-lg text-xs text-gray-300 font-sans italic space-y-1">
                    <span className="font-bold text-[10px] text-amber-400 uppercase font-mono tracking-wider flex items-center gap-1">
                      <Bot className="w-3.5 h-3.5" />
                      Representative Response:
                    </span>
                    <p>{t.response}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* EMPLOYEE PORTAL STAFF COMMAND CORE (Shown if authenticated user role is Employee) */}
      {profile && profile.role === "employee" && (
        <div className="bg-gradient-to-br from-[#0c0f18] to-neutral-950 p-6 rounded-2xl border border-emerald-500/20 space-y-5 animate-slideUp">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-emerald-400" />
              <h4 className="text-sm font-black text-emerald-400 uppercase tracking-widest font-display">Staff Headquarters Command Core</h4>
            </div>
            {profile.status === "pending_approval" ? (
              <span className="px-3 py-1 bg-amber-600/20 text-amber-400 text-xs font-bold rounded-lg uppercase border border-amber-500/25">Awaiting Admin Verification 🚧</span>
            ) : (
              <div className="px-3 py-1 bg-emerald-600/20 text-emerald-400 text-xs font-bold rounded-lg uppercase border border-emerald-500/25 font-mono">Active Staff Access Verified</div>
            )}
          </div>

          {profile.status === "pending_approval" ? (
            <div className="p-4 bg-amber-950/10 border border-amber-500/20 rounded-xl text-center space-y-2 font-sans">
              <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto animate-bounce" />
              <h5 className="text-xs font-bold text-white">Your Employee Account application is currently pending supervisor review.</h5>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                Super Admin will verify and activate your staff referral code (maximum of 5 allowed). Check your dashboard here shortly or ask admin via email.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Referral Code Tracker */}
                <div className="bg-neutral-900 border border-white/5 p-4 rounded-xl space-y-2">
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold block font-mono">My Referral Code</span>
                  <div className="bg-neutral-950 p-2.5 rounded-lg border border-white/5 text-center text-emerald-400 font-mono font-black tracking-widest text-lg">
                    {profile.referralCode || "ARENA-STAFF-N/A"}
                  </div>
                  <p className="text-[10px] text-gray-400 font-sans leading-relaxed">
                    Share this code with 6 customers who subscribe to secure a free month of Premium pass, or 10 customers for a 4-month extension!
                  </p>
                </div>

                {/* Referral Quota Count */}
                <div className="bg-neutral-900 border border-white/5 p-4 rounded-xl space-y-2">
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold block font-mono">Referral Millestones Tracker</span>
                  <div className="flex items-baseline space-x-1.5 justify-center py-2">
                    <span className="text-3xl font-black text-white font-mono">{adminUsers.filter(u => u.referredBy === profile.referralCode).length}</span>
                    <span className="text-xs text-gray-400">/ 6 minimum targets</span>
                  </div>
                  <p className="text-[10px] text-gray-400 leading-relaxed font-sans">
                    Targets resets at the end of the month. If unmet, a 5-day grace grace period warning will trigger before profile downgrades.
                  </p>
                </div>

                {/* Powerful workspace connectors links */}
                <div className="bg-neutral-900 border border-white/5 p-4 rounded-xl space-y-2.5">
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold block font-mono">Google Workspace integrations</span>
                  <div className="grid grid-cols-1 gap-1.5 font-sans">
                    <a href="https://meet.google.com" target="_blank" rel="noreferrer" className="flex items-center space-x-2 text-xs text-amber-400 hover:text-white hover:underline transition-all">
                      <Video className="w-3.5 h-3.5" />
                      <span>Launch Google Meet Video Call</span>
                    </a>
                    <a href="https://chat.google.com" target="_blank" rel="noreferrer" className="flex items-center space-x-2 text-xs text-amber-400 hover:text-white hover:underline transition-all">
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Ping Supervisor via Google Chat</span>
                    </a>
                    <a href="https://calendar.google" target="_blank" rel="noreferrer" className="flex items-center space-x-2 text-xs text-amber-400 hover:text-white hover:underline transition-all">
                      <Clock className="w-3.5 h-3.5" />
                      <span>View Team Google Calendar</span>
                    </a>
                  </div>
                </div>

              </div>

              {/* Assigned Support Complaints Tickets and AI Popcorn Copilot */}
              <div className="space-y-3.5">
                <h5 className="text-xs font-black text-white uppercase tracking-wider font-display">Client Tickets Assigned To Me ({adminTickets.length})</h5>
                <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                  {adminTickets.map(ticket => (
                    <div key={ticket.id} className="p-4 bg-neutral-900/60 border border-white/5 rounded-xl space-y-3.5 font-sans">
                      <div className="flex justify-between items-center text-[10px] font-mono text-gray-500">
                        <span>User: {ticket.userEmail}</span>
                        <span>{ticket.status.toUpperCase()}</span>
                      </div>
                      <p className="text-xs text-white">Client Complaint: "{ticket.message}"</p>
                      
                      {/* Gemini Copilot Assistant generator field */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <button 
                            onClick={() => handleDraftAiSupportResponse(ticket)}
                            disabled={draftingTicketId === ticket.id}
                            className="bg-amber-500/20 hover:bg-amber-500 font-bold hover:text-white border border-amber-500/20 text-amber-400 text-[10px] px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center space-x-1"
                          >
                            <Bot className="w-3.5 h-3.5" />
                            <span>{draftingTicketId === ticket.id ? "Analyzing watch history..." : "Generate AI-CoPilot Recommended Answer"}</span>
                          </button>
                        </div>

                        {aiDrafts[ticket.id] && (
                          <div className="p-3 bg-neutral-900/20 border border-amber-500/10 rounded-lg space-y-2 font-sans animate-fadeIn">
                            <p className="text-[11px] text-gray-300 italic">" {aiDrafts[ticket.id]} "</p>
                            <div className="flex gap-2">
                              <button 
                                onClick={() => handleReplyTicket(ticket.id, aiDrafts[ticket.id])}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg transition-all"
                              >
                                Accept & Dispatch Reply
                              </button>
                              <button 
                                onClick={() => setAiDrafts(prev => { const n = {...prev}; delete n[ticket.id]; return n; })}
                                className="bg-white/5 hover:bg-white/10 text-gray-400 text-[10px] px-2.5 py-1 rounded-lg transition-all"
                              >
                                Edit / Clear
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {adminTickets.length === 0 && (
                    <p className="text-center text-xs text-gray-600 py-4 font-sans">Hooray! No pending customer tickets assigned under your code.</p>
                  )}
                </div>
              </div>

            </div>
          )}
        </div>
      )}

      {/* SUPER ADMIN CONTROL CENTER OVERLAY (Shown if authenticated user role is Admin) */}
      {profile && profile.role === "admin" && (
        <div className="bg-gradient-to-br from-[#120a13] to-neutral-950 p-6 rounded-2xl border border-red-500/20 space-y-6 animate-slideUp">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/5 pb-3 gap-2">
            <div className="flex items-center space-x-2">
              <ShieldAlert className="w-5 h-5 text-red-500" />
              <h4 className="text-sm font-black text-red-500 uppercase tracking-widest font-display">Imperial Overlord Admin Panel 👑</h4>
            </div>
            
            {confirmBackupZip ? (
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  disabled={isDownloadingZip}
                  onClick={handleDownloadCodebaseZip}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-3 py-2 rounded-xl cursor-pointer"
                >
                  {isDownloadingZip ? "Downloading..." : "Confirm Download"}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmBackupZip(false)}
                  className="bg-white/10 hover:bg-white/20 text-zinc-300 text-xs px-3 py-2 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button 
                type="button"
                onClick={() => setConfirmBackupZip(true)}
                className="bg-red-600 hover:bg-red-700 font-sans font-bold text-white text-xs px-4 py-2 rounded-xl flex items-center space-x-1.5 transition-all shadow-lg shadow-red-700/20 cursor-pointer"
              >
                <FileCode className="w-4 h-4" />
                <span>Backup Entire System (Code ZIP)</span>
              </button>
            )}
          </div>

          <p className="text-[11px] text-gray-400 font-sans leading-relaxed">
            Welcome Master! You have complete administrative credentials to activate subscribers, edit roles, oversee staffing headcount caps ({employeeCount}/5 active), and securely download the entire deployment bundle code.
          </p>

          {/* Real-time Visitor & User Metrics Dashboard */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-sans">
            <div className="bg-neutral-900/40 border border-emerald-500/20 p-4 rounded-xl flex flex-col justify-between">
              <span className="text-[9px] text-emerald-400 uppercase tracking-wider font-mono font-bold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                <span>Active Users Online</span>
              </span>
              <div className="my-2">
                <span className="text-3xl font-black text-white font-mono">
                  {adminUsers.filter(u => {
                    if (!u.lastActiveAt) return false;
                    const diff = (Date.now() - new Date(u.lastActiveAt).getTime()) / 60000;
                    return diff <= 5;
                  }).length || 1}
                </span>
                <span className="text-gray-500 text-xs ml-1.5">active now</span>
              </div>
              <p className="text-[10px] text-gray-500 leading-normal">Interacting with the hub in the last 5 minutes.</p>
            </div>

            <div className="bg-neutral-900/40 border border-[#00ffcc]/20 p-4 rounded-xl flex flex-col justify-between">
              <span className="text-[9px] text-[#00ffcc] uppercase tracking-wider font-mono font-bold flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                <span>All-Time Visitors</span>
              </span>
              <div className="my-2">
                <span className="text-3xl font-black text-white font-mono">{adminUsers.length}</span>
                <span className="text-gray-500 text-xs ml-1.5">registered</span>
              </div>
              <p className="text-[10px] text-gray-500 leading-normal">Total readers & viewers with registered profile records.</p>
            </div>

            <div className="bg-neutral-900/40 border border-amber-500/20 p-4 rounded-xl flex flex-col justify-between">
              <span className="text-[9px] text-amber-400 uppercase tracking-wider font-mono font-bold flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" />
                <span>Active Streams</span>
              </span>
              <div className="my-2">
                <span className="text-3xl font-black text-white font-mono">
                  {adminUsers.filter(u => u.subscriptionType === "premium" || u.role === "admin").length}
                </span>
                <span className="text-gray-500 text-xs ml-1.5">VIP accounts</span>
              </div>
              <p className="text-[10px] text-gray-500 leading-normal">Active VIP premium subscriber headcount list.</p>
            </div>
          </div>

          {/* Master User Directory and Tracking logs (Collapsible Panel) */}
          <div className="bg-neutral-900/50 border border-white/5 rounded-xl p-4 font-sans">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <h5 className="text-xs font-black text-white uppercase tracking-wider flex items-center space-x-2 font-display">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  <span>🔐 Master User Session Directory & History Log</span>
                </h5>
                <p className="text-[10px] text-gray-500">View real-time heartbeats and active profiles of all users.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowUsersAudit(!showUsersAudit)}
                className="w-full sm:w-auto px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-xs font-bold transition-all cursor-pointer border border-white/5"
              >
                {showUsersAudit ? "Hide Directory ✕" : `Audit registered users (${adminUsers.length})`}
              </button>
            </div>

            {showUsersAudit && (
              <div className="mt-4 border-t border-white/5 pt-4 space-y-3">
                <div className="max-h-80 overflow-y-auto pr-1 space-y-2">
                  {adminUsers.map((u) => {
                    const isOnline = u.lastActiveAt && ((Date.now() - new Date(u.lastActiveAt).getTime()) / 60000 <= 5);
                    return (
                      <div key={u.uid} className="p-3 bg-black/40 border border-white/5 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-white font-black">{u.fullName || "User Record"}</span>
                            <span className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded ${
                              isOnline ? "text-emerald-400 bg-emerald-500/10 animate-pulse" : "text-gray-500 bg-white/5"
                            }`}>
                              {isOnline ? "● ONLINE" : "OFFLINE"}
                            </span>
                            <span className="text-zinc-500 font-mono text-[9px]">({u.role?.toUpperCase() || "CUSTOMER"})</span>
                          </div>
                          <p className="text-[10px] text-gray-400 font-mono">{u.email}</p>
                        </div>
                        <div className="text-left sm:text-right space-y-1 text-[10px] font-mono">
                          <p className="text-gray-400">
                            Last Active: <span className="text-white">{u.lastActiveAt ? new Date(u.lastActiveAt).toLocaleString() : "First Registration"}</span>
                          </p>
                          <p className="text-gray-500">
                            Subs: <span className={`font-bold ${u.subscriptionType === "premium" ? "text-emerald-400" : "text-amber-500"}`}>{u.subscriptionType?.toUpperCase() || "TRIAL"}</span>
                          </p>
                        </div>
                      </div>
                    );
                  })}
                  {adminUsers.length === 0 && (
                    <p className="text-center text-xs text-gray-600 py-6">No users found in database.</p>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 font-sans">
            
            {/* MPESA Billing Screenshot Verification Queue */}
            <div className="bg-neutral-900 border border-white/5 p-4 rounded-xl space-y-3.5">
              <h5 className="text-xs font-black text-white uppercase tracking-wider flex items-center space-x-1.5 font-display">
                <Coins className="w-4 h-4 text-emerald-400" />
                <span>Subscriber billing claim queue ({adminPayments.filter(p => p.status === "pending").length} pending)</span>
              </h5>
              
              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {adminPayments.map(p => (
                  <div key={p.id} className="p-3 bg-neutral-950/60 border border-white/5 rounded-xl space-y-2.5">
                    <div className="flex justify-between items-center text-[10px] font-mono font-bold">
                      <span className="text-gray-300">User: {p.userName} ({p.userEmail})</span>
                      <span className={p.status === "pending" ? "text-amber-400" : "text-emerald-400"}>{p.status.toUpperCase()}</span>
                    </div>
                    <p className="text-xs text-white">Paid amount: <strong>KES {p.amountPaid}</strong></p>
                    
                    {p.screenshotUrl && (
                      <div className="relative group text-center bg-black/40 p-1.5 rounded-lg border border-white/5">
                        <img
                          src={p.screenshotUrl}
                          alt="MPESA Screenshot"
                          referrerPolicy="no-referrer"
                          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                          className="max-h-24 mx-auto rounded border border-white/10"
                        />
                        <span className="text-[9px] text-gray-500 block mt-1">Review MPESA Receipt text snippet</span>
                      </div>
                    )}

                    {p.status === "pending" && (
                      <button 
                        onClick={() => handleApprovePremium(p)}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 font-bold text-white text-[10px] py-2 rounded-lg transition-all"
                      >
                        Verify payment & Promoted to Premium
                      </button>
                    )}
                  </div>
                ))}
                {adminPayments.length === 0 && (
                  <p className="text-center text-xs text-gray-600 py-4 font-sans">Clean! No user payment verifications pending in queue.</p>
                )}
              </div>
            </div>

            {/* Employee applications approval / active staff queue */}
            <div className="bg-neutral-900 border border-white/5 p-4 rounded-xl space-y-3.5">
              <h5 className="text-xs font-black text-white uppercase tracking-wider flex items-center space-x-1.5 font-display">
                <Users className="w-4 h-4 text-amber-400" />
                <span>Employee Staff Manager ({adminUsers.filter(u => u.role === "employee").length} Registered)</span>
              </h5>

              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {adminUsers.filter(u => u.role === "employee").map(u => (
                  <div key={u.uid} className="p-3 bg-neutral-950/60 border border-white/5 rounded-xl flex items-center justify-between font-sans">
                    <div>
                      <h6 className="text-xs font-bold text-white leading-tight">{u.fullName}</h6>
                      <p className="text-[10px] text-gray-400">{u.email}</p>
                      <p className="text-[10px] text-emerald-400 font-mono">Code: {u.referralCode || "N/A"}</p>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      {u.status === "pending_approval" ? (
                        <button 
                          onClick={() => handleApproveEmployee(u.uid)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-[9px] font-bold px-3 py-1.5 rounded-lg transition-all"
                          title="Verify as safe Staff referral partner"
                        >
                          Approve Staff
                        </button>
                      ) : confirmFireUid === u.uid ? (
                        <div className="flex items-center space-x-1.5">
                          <button 
                            type="button"
                            onClick={() => handleFireEmployee(u.uid)}
                            className="bg-red-600 hover:bg-red-500 text-white text-[9px] font-bold px-2.5 py-1.5 rounded-lg transition-all cursor-pointer"
                          >
                            Confirm Dismiss
                          </button>
                          <button 
                            type="button"
                            onClick={() => setConfirmFireUid(null)}
                            className="bg-white/10 hover:bg-white/20 text-zinc-300 text-[9px] font-bold px-2.5 py-1.5 rounded-lg transition-all cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button 
                          type="button"
                          onClick={() => setConfirmFireUid(u.uid)}
                          className="bg-red-500/10 hover:bg-red-600 hover:text-white border border-red-500/15 text-red-400 text-[9px] font-bold px-3 py-1.5 rounded-lg transition-all cursor-pointer"
                          title="Decline or fire"
                        >
                          Decline / Dismiss
                        </button>
                      )}
                    </div>
                  </div>
                ))}
                {adminUsers.filter(u => u.role === "employee").length === 0 && (
                  <p className="text-center text-xs text-gray-600 py-4 font-sans">None. Register an employee account dynamically in SignUp to test approval loops.</p>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* --- FLOATING AUTH DUAL MODE MODAL SCREEN --- */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto overscroll-contain">
          <div className="bg-[#0b0c13] border border-white/10 rounded-3xl p-6 w-full max-w-md max-h-[90dvh] overflow-y-auto my-auto space-y-5 shadow-2xl relative font-sans animate-slideUp">
            
            <button 
              onClick={() => setShowAuthModal(false)}
              className="absolute right-4 top-4 p-1 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-1">
              <h3 className="text-xl font-black text-amber-400 font-display flex items-center justify-center space-x-2">
                <Sparkles className="w-5 h-5 animate-pulse" />
                <span>MOVIE ARENA AUTH CORE</span>
              </h3>
              <p className="text-xs text-gray-400">Unlock infinite streaming channels, music mixes, and VIP playlists</p>
            </div>

            {error && (
              <div className="p-3 bg-red-950/20 border border-red-500/20 rounded-xl text-xs text-red-400 flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-3 bg-emerald-950/20 border border-emerald-500/20 rounded-xl text-xs text-emerald-400 flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 flex-shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {authMode === "forgot" ? (
              <div className="space-y-4 font-sans">
                <div>
                  <label className="block text-[10px] text-gray-400 font-bold uppercase mb-1.5">Registered Email</label>
                  <input 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-neutral-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-500 w-full placeholder-gray-500"
                    placeholder="name@email.com"
                  />
                </div>
                <button 
                  onClick={handleForgotPassword}
                  className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2.5 rounded-xl transition-all shadow-lg cursor-pointer"
                >
                  Send Password Reset Link
                </button>
                <div className="text-center">
                  <span onClick={() => setAuthMode("login")} className="text-xs text-amber-400 hover:underline cursor-pointer">Back to Login</span>
                </div>
              </div>
            ) : (
              <form onSubmit={authMode === "signup" ? handleRegister : handleLogin} className="space-y-4 font-sans">
                
                {/* Workspace Select Portal */}
                <div className="space-y-1.5 bg-neutral-950/40 p-2.5 rounded-xl border border-white/5">
                  <label className="block text-[9px] text-gray-400 font-bold uppercase tracking-wider mb-1">
                    Your Role Account Profile (Choose before registration or Google Logon)
                  </label>
                  <div className="grid grid-cols-2 gap-2 bg-neutral-900 p-1 rounded-xl">
                    <button 
                      type="button" 
                      onClick={() => setSignupRole("customer")}
                      className={`py-1.5 rounded-lg text-xs font-black transition-all ${signupRole === "customer" ? "bg-red-600 text-white" : "text-gray-400 hover:text-white"}`}
                    >
                      Customer App 🍿
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setSignupRole("employee")}
                      className={`py-1.5 rounded-lg text-xs font-black transition-all ${signupRole === "employee" ? "bg-emerald-600 text-white" : "text-gray-400 hover:text-white"}`}
                    >
                      Employee Staff 📊
                    </button>
                  </div>
                </div>

                {authMode === "signup" && (
                  <>

                    <div>
                      <label className="block text-[10px] text-gray-400 font-bold uppercase mb-1.5">Full Name</label>
                      <input 
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="bg-neutral-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-500 w-full placeholder-gray-500"
                        placeholder="e.g. Amanda Mutindi"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] text-gray-400 font-bold uppercase mb-1.5">Phone Number</label>
                      <input 
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="bg-neutral-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-500 w-full placeholder-gray-500"
                        placeholder="e.g. +254712345678"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-[10px] text-gray-400 font-bold uppercase mb-1.5">Email Address</label>
                  <input 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-neutral-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-500 w-full placeholder-gray-500"
                    placeholder="name@gmail.com"
                    required
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-[10px] text-gray-400 font-bold uppercase">Secret Password</label>
                    {authMode === "login" && (
                      <span onClick={() => setAuthMode("forgot")} className="text-[10px] text-amber-400 hover:underline cursor-pointer">Forgot?</span>
                    )}
                  </div>
                  <div className="relative">
                    <input 
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-neutral-900 border border-white/10 rounded-xl px-3.5 py-2 pr-10 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-500 w-full placeholder-gray-500"
                      placeholder="••••••••••••"
                      required
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-gray-500 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {authMode === "signup" && (
                  <>
                    <div>
                      <label className="block text-[10px] text-gray-400 font-bold uppercase mb-1.5">Confirm Password</label>
                      <input 
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="bg-neutral-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-500 w-full placeholder-gray-500"
                        placeholder="••••••••••••"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] text-gray-400 font-bold uppercase mb-1.5">Referral Code (Optional)</label>
                      <input 
                        type="text"
                        value={referralCode}
                        onChange={(e) => setReferralCode(e.target.value)}
                        className="bg-neutral-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-500 w-full placeholder-gray-500"
                        placeholder="e.g. ARENA-STAFF-XM45"
                      />
                    </div>
                  </>
                )}

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-red-600 hover:bg-red-700 disabled:bg-red-800 text-white text-xs font-black py-2.5 rounded-xl transition-all shadow-lg shadow-red-700/20 cursor-pointer flex justify-center items-center"
                >
                  {loading ? "Processing..." : authMode === "signup" ? "Create Account & Start VIP Trial" : "Secure Login"}
                </button>

                <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-white/5"></div>
                  <span className="flex-shrink mx-4 text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold">or</span>
                  <div className="flex-grow border-t border-white/5"></div>
                </div>

                <button 
                  type="button"
                  onClick={handleGoogleSignIn}
                  className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs font-bold py-2.5 rounded-xl transition-all flex items-center justify-center space-x-2.5 cursor-pointer shadow-lg"
                >
                  {/* Google Custom GSI Icon */}
                  <svg className="w-4 h-4" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                  </svg>
                  <span>Use Single Sign-On with Google</span>
                </button>

                <div className="text-center">
                  <span 
                    onClick={() => setAuthMode(authMode === "signup" ? "login" : "signup")}
                    className="text-xs text-amber-400 hover:underline cursor-pointer transition-all"
                  >
                    {authMode === "signup" ? "Already have an account? Log In" : "New member? Sign up and get free Trial"}
                  </span>
                </div>

              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
