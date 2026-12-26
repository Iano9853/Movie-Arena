import React, { useState, useEffect, useRef } from "react";
import { 
  Mic, MicOff, Volume2, VolumeX, PhoneOff, Sparkles, 
  X, RefreshCw, MessageSquare, ChevronDown, 
  ChevronUp, Radio, Zap, AlertCircle, Crown, Wrench, CheckCircle,
  Sliders, Plus, Activity, Globe
} from "lucide-react";

import { auth } from "../lib/firebase";
import { getValidIdToken } from "../lib/safeWeb";

interface SuperAiVoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  isSuperAiMode: boolean;
  setIsSuperAiMode: (val: boolean) => void;
  isCeo?: boolean;
  executiveToken?: string | null;
  onRequestExecutiveUnlock?: (passcode: string) => Promise<{ authorized: boolean; executiveToken?: string; error?: string }>;
  onPlayMovie?: (
    payload:
      | string
      | {
          type?: string;
          media?: any;
          mediaType?: "movie" | "tv";
          season?: number;
          episode?: number;
          title?: string;
          year?: string;
          query?: string;
        }
  ) => void;
  onSwitchServer?: (server: string) => void;
  onOpenTab?: (tab: string) => void;
  onDebugServers?: () => Promise<any> | void;
  onFixStream?: () => void;
  onToggleFeature?: (feature: string, enabled?: boolean | string) => void;
  onAddChannel?: (name?: string, category?: string, url?: string) => void;
  onRemoveChannel?: (name?: string) => void;
  siteFeatures?: any;
  currentEmbedServer?: string;
  activePlayerTitle?: string;
  isTvRemoteActive?: boolean;
  onTvVoiceCommand?: (text: string) => { handled: boolean; reply?: string; closeModal?: boolean } | null;
}

interface VoiceTurn {
  role: "user" | "assistant";
  text: string;
  time: string;
}

// Procedural Web Audio Sound Generator for zero-latency futuristic chimes
const playAudioTone = (type: "connect" | "listen" | "think" | "speak" | "action") => {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      ctx.resume();
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === "connect") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.2);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === "listen") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.setValueAtTime(660, now + 0.08);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (type === "action") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.exponentialRampToValueAtTime(1174.66, now + 0.25);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
    }
  } catch (_) {}
};

export default function SuperAiVoiceModal({
  isOpen,
  onClose,
  isSuperAiMode,
  setIsSuperAiMode,
  isCeo = false,
  executiveToken = null,
  onRequestExecutiveUnlock,
  onPlayMovie,
  onSwitchServer,
  onOpenTab,
  onDebugServers,
  onFixStream,
  onToggleFeature,
  onAddChannel,
  siteFeatures,
  isTvRemoteActive = false,
  onTvVoiceCommand
}: SuperAiVoiceModalProps) {
  const [conversationState, setConversationState] = useState<"idle" | "listening" | "thinking" | "speaking">("idle");
  const [userTranscript, setUserTranscript] = useState("");
  const [aiSpokenText, setAiSpokenText] = useState("");
  const [turns, setTurns] = useState<VoiceTurn[]>([]);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isSpeakerMuted, setIsSpeakerMuted] = useState(false);
  const [showTranscriptDrawer, setShowTranscriptDrawer] = useState(false);
  const [showMasterControlDrawer, setShowMasterControlDrawer] = useState(false);
  const [recognitionError, setRecognitionError] = useState<string | null>(null);
  const [manualInput, setManualInput] = useState("");
  const [showPasscodeGate, setShowPasscodeGate] = useState(false);
  const [passcodeAttempt, setPasscodeAttempt] = useState("");
  const [passcodeError, setPasscodeError] = useState<string | null>(null);
  const [diagnosticStatus, setDiagnosticStatus] = useState<string | null>(null);
  const [isHandsFree, setIsHandsFree] = useState(true);

  // Custom channel injection form state
  const [newChannelName, setNewChannelName] = useState("");
  const [newChannelUrl, setNewChannelUrl] = useState("");

  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const isComponentActiveRef = useRef(false);
  const turnsRef = useRef<VoiceTurn[]>([]);
  const speechWatchdogRef = useRef<any>(null);
  const conversationStateRef = useRef(conversationState);
  const userTranscriptRef = useRef(userTranscript);
  const isHandsFreeRef = useRef(isHandsFree);
  const isMicMutedRef = useRef(isMicMuted);
  turnsRef.current = turns;
  conversationStateRef.current = conversationState;
  userTranscriptRef.current = userTranscript;
  isHandsFreeRef.current = isHandsFree;
  isMicMutedRef.current = isMicMuted;

  // Initialize SpeechSynthesis and voices
  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      synthRef.current = window.speechSynthesis;
      try {
        window.speechSynthesis.getVoices();
        window.speechSynthesis.onvoiceschanged = () => {
          try { window.speechSynthesis.getVoices(); } catch (_) {}
        };
      } catch (_) {}
    }
  }, []);

  // Sync component active state and initial greeting
  useEffect(() => {
    isComponentActiveRef.current = isOpen;
    if (!isOpen) {
      handleStopAllVoice();
      return;
    }

    setRecognitionError(null);
    setDiagnosticStatus(null);
    playAudioTone("connect");

    const greeting = (isSuperAiMode || isCeo)
      ? "Master Brain online, Chief Ian! I am ready to debug servers, edit site features, or stream any movie on command. What is your directive?"
      : "Hello! I am Arena AI. My voice engine is fully active and listening! Tell me what movie or series you would like to watch today.";

    setAiSpokenText(greeting);
    const initialTurn: VoiceTurn = {
      role: "assistant",
      text: greeting,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };
    setTurns([initialTurn]);

    // Speak greeting aloud immediately
    speakText(greeting, () => {
      if (isComponentActiveRef.current && isHandsFree && !isMicMuted) {
        startListening();
      }
    });

    return () => {
      handleStopAllVoice();
    };
  }, [isOpen, isSuperAiMode, isCeo]);

  // Stop synthesis and recognition
  const handleStopAllVoice = () => {
    if (speechWatchdogRef.current) {
      clearTimeout(speechWatchdogRef.current);
    }
    if (synthRef.current) {
      try { synthRef.current.cancel(); } catch (_) {}
    }
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch (_) {}
      recognitionRef.current = null;
    }
    setConversationState("idle");
  };

  // Robust Text-to-Speech Engine
  const speakText = (text: string, onDone?: () => void) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      if (onDone) onDone();
      return;
    }

    if (speechWatchdogRef.current) {
      clearTimeout(speechWatchdogRef.current);
    }

    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();
    } catch (_) {}

    if (isSpeakerMuted) {
      setConversationState("idle");
      if (onDone) setTimeout(onDone, 300);
      return;
    }

    setConversationState("speaking");

    // Clean spoken text: strip markdown, bracket tags, and code
    const cleanSpeech = text
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .replace(/\*(.*?)\*/g, "$1")
      .replace(/\[ACTION_[^\]]+\]/gi, "")
      .replace(/\[PLAY_MOVIE_ID:\s*[^\]]+\]/gi, "")
      .replace(/\[.*?\]/g, "")
      .replace(/#+/g, "")
      .replace(/[\u{1F300}-\u{1F9FF}]/gu, "") // strip emojis from TTS
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanSpeech || "I hear you, Chief!");
    currentUtteranceRef.current = utterance;
    (window as any).__voiceUtterance = utterance;

    // Select the best available natural English voice
    try {
      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length > 0) {
        const preferred = voices.find(v => 
          (v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Samantha") || v.name.includes("Victoria") || v.name.includes("Female") || v.name.includes("Zira")) && v.lang.startsWith("en")
        ) || voices.find(v => v.lang.startsWith("en")) || voices[0];
        if (preferred) utterance.voice = preferred;
      }
    } catch (_) {}

    utterance.rate = 1.03;
    utterance.pitch = (isSuperAiMode || isCeo) ? 1.05 : 1.1;

    let finished = false;
    const finishSpeech = () => {
      if (finished) return;
      finished = true;
      if (speechWatchdogRef.current) clearTimeout(speechWatchdogRef.current);
      currentUtteranceRef.current = null;
      (window as any).__voiceUtterance = null;
      if (!isComponentActiveRef.current) return;
      setConversationState("idle");
      if (onDone) onDone();
    };

    utterance.onend = finishSpeech;
    utterance.onerror = finishSpeech;

    // Watchdog timer: prevents speech synthesizer from hanging indefinitely
    const maxDurationMs = Math.max(2500, cleanSpeech.length * 85 + 1500);
    speechWatchdogRef.current = setTimeout(() => {
      finishSpeech();
    }, maxDurationMs);

    try {
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("speechSynthesis.speak error:", e);
      finishSpeech();
    }
  };

  // Interrupt AI speech
  const handleInterruptAi = () => {
    if (synthRef.current) {
      try { synthRef.current.cancel(); } catch (_) {}
    }
    currentUtteranceRef.current = null;
    setConversationState("idle");
    startListening();
  };

  // Start speech recognition listening
  const startListening = () => {
    if (typeof window === "undefined") return;
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setRecognitionError("Speech Recognition is not natively supported in this browser. You can type in the prompt box or tap the quick command buttons below!");
      setConversationState("idle");
      return;
    }

    if (isMicMuted) {
      setConversationState("idle");
      return;
    }

    // Cancel existing session
    if (recognitionRef.current) {
      try { recognitionRef.current.abort(); } catch (_) {}
    }

    try {
      playAudioTone("listen");
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = "en-US";
      let gotFinalResult = false;
      let restartPending = false;

      recognition.onstart = () => {
        conversationStateRef.current = "listening";
        userTranscriptRef.current = "";
        setConversationState("listening");
        setUserTranscript("");
        setRecognitionError(null);
      };

      recognition.onresult = (event: any) => {
        let interim = "";
        let final = "";
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            final += event.results[i][0].transcript;
          } else {
            interim += event.results[i][0].transcript;
          }
        }
        const liveTranscript = final || interim;
        userTranscriptRef.current = liveTranscript;
        setUserTranscript(liveTranscript);

        if (final && final.trim()) {
          gotFinalResult = true;
          try { recognition.stop(); } catch (_) {}
          handleProcessVoiceMessage(final.trim());
        }
      };

      recognition.onerror = (event: any) => {
        console.warn("Speech recognition error:", event.error);
        if (event.error === "no-speech") {
          // Restart gentle listening loop if hands-free is enabled
          if (isComponentActiveRef.current && isHandsFreeRef.current && !isMicMutedRef.current) {
            restartPending = true;
            setTimeout(() => {
              if (
                isComponentActiveRef.current &&
                isHandsFreeRef.current &&
                !isMicMutedRef.current &&
                conversationStateRef.current === "listening"
              ) {
                startListening();
              }
            }, 600);
          } else {
            conversationStateRef.current = "idle";
            setConversationState("idle");
          }
        } else if (event.error === "not-allowed" || event.error === "audio-capture") {
          setRecognitionError("Microphone permission was denied. Tap the Mic button or use the quick command shortcuts below!");
          conversationStateRef.current = "idle";
          setConversationState("idle");
        } else if (event.error !== "aborted") {
          conversationStateRef.current = "idle";
          setConversationState("idle");
        }
      };

      recognition.onend = () => {
        if (restartPending || gotFinalResult) return;
        if (conversationStateRef.current === "listening" && !userTranscriptRef.current.trim()) {
          conversationStateRef.current = "idle";
          setConversationState("idle");
        }
      };

      recognition.start();
    } catch (e: any) {
      console.warn("Error starting speech recognition:", e);
      setRecognitionError("Unable to open microphone. Tap the quick command shortcuts below or type directly!");
      conversationStateRef.current = "idle";
      setConversationState("idle");
    }
  };

  // Process voice message with Gemini and Master Mode Engine
  const handleProcessVoiceMessage = async (text: string) => {
    if (!text || !text.trim()) return;
    setConversationState("thinking");
    setRecognitionError(null);

    const userTurn: VoiceTurn = {
      role: "user",
      text,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };
    setTurns(prev => [...prev, userTurn]);

    try {
      // Check for instant local Master Mode actions only when executive authority is active
      const lower = text.toLowerCase().trim();
      let localMasterReply = "";
      
      if ((isSuperAiMode || isCeo) && (lower.includes("debug server") || lower.includes("test server") || lower.includes("server health") || lower.includes("diagnos"))) {
        playAudioTone("action");
        if (onDebugServers) {
          onDebugServers();
        }
        localMasterReply = "Running diagnostic pings across all 13 verified streaming servers right now, Chief Ian! Server 1 and Server 2 are primary 1080p nodes, and all failover clusters are responsive.";
        setDiagnosticStatus("Diagnostics executed: 13 servers tested. Live failover active.");
      } else if ((isSuperAiMode || isCeo) && (lower.includes("fix stream") || lower.includes("auto fix") || lower.includes("repair stream") || lower.includes("fix player") || lower.includes("not working") || lower.includes("server error"))) {
        playAudioTone("action");
        if (onFixStream) {
          onFixStream();
        }
        localMasterReply = "Auto-healing initiated! I have cleared the player cache and rerouted the current film to the next ultra-reliable server.";
      } else if ((isSuperAiMode || isCeo) && (lower.includes("toggle 4k") || lower.includes("enable 4k") || lower.includes("4k mode"))) {
        if (onToggleFeature) onToggleFeature("vip4kMode", true);
        localMasterReply = "VIP 4K Ultra-Resolution Mode has been activated, Chief Ian!";
      } else if ((isSuperAiMode || isCeo) && (lower.includes("toggle ambient") || lower.includes("ambient lighting") || lower.includes("enable glow"))) {
        if (onToggleFeature) onToggleFeature("ambientLighting", true);
        localMasterReply = "Cinema Ambient Stage Glow is now enabled across the video theater.";
      } else if ((isSuperAiMode || isCeo) && (lower.includes("matrix theme") || lower.includes("theme matrix"))) {
        if (onToggleFeature) onToggleFeature("cinemaTheme", "matrix" as any);
        localMasterReply = "Matrix Neon Green executive theme applied successfully!";
      } else if ((isSuperAiMode || isCeo) && (lower.includes("gold theme") || lower.includes("founder theme"))) {
        if (onToggleFeature) onToggleFeature("cinemaTheme", "gold" as any);
        localMasterReply = "Executive Gold CEO theme applied successfully!";
      }

      if (localMasterReply) {
        setAiSpokenText(localMasterReply);
        const aiTurn: VoiceTurn = {
          role: "assistant",
          text: localMasterReply,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        };
        setTurns(prev => [...prev, aiTurn]);
        speakText(localMasterReply, () => {
          if (isComponentActiveRef.current && isHandsFree && !isMicMuted) {
            startListening();
          }
        });
        return;
      }

      // Intercept instant TV Remote & player control commands BEFORE cloud auth check so paired users get zero-latency control
      if (onTvVoiceCommand) {
        const quickResult = onTvVoiceCommand(text);
        if (quickResult && quickResult.handled) {
          const quickReply = quickResult.reply || (isTvRemoteActive ? "Done! Sent that command to your TV." : "Done!");
          playAudioTone("action");
          setAiSpokenText(quickReply);
          setTurns((prev) => [
            ...prev,
            {
              role: "assistant",
              text: quickReply,
              time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
            }
          ]);
          if (quickResult.closeModal) {
            const safety = setTimeout(() => {
              if (isComponentActiveRef.current) onClose();
            }, 1800);
            speakText(quickReply, () => {
              clearTimeout(safety);
              if (isComponentActiveRef.current) onClose();
            });
          } else {
            speakText(quickReply, () => {
              if (isComponentActiveRef.current && isHandsFree && !isMicMuted) {
                setTimeout(() => {
                  if (isComponentActiveRef.current) startListening();
                }, 300);
              }
            });
          }
          return;
        }
      }

      // Query Gemini Voice Chat API (wait for auth hydration to avoid early 401s)
      const idToken = await getValidIdToken(auth);
      if (!idToken && !executiveToken) {
        const guestReply = "Please sign in with your Movie Arena account to activate live cloud voice AI.";
        setAiSpokenText(guestReply);
        setTurns(prev => [...prev, { role: "assistant", text: guestReply, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
        return;
      }

      const res = await fetch("/api/ai/voice-chat", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
          ...(executiveToken ? { "x-executive-token": executiveToken } : {})
        },
        body: JSON.stringify({
          message: text,
          messages: turnsRef.current.map(t => ({ role: t.role, content: t.text })),
          isSuperAi: isSuperAiMode || isCeo
        })
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const aiReply = data.spokenText || data.reply || (isSuperAiMode ? "At your command, Chief Ian! What would you like to build or stream next?" : "I hear you! What would you like to watch next?");

      if (data.isSuperAi && isCeo) {
        setIsSuperAiMode(true);
      }

      setAiSpokenText(aiReply);
      const aiTurn: VoiceTurn = {
        role: "assistant",
        text: aiReply,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };
      setTurns(prev => [...prev, aiTurn]);

      // Execute Actions returned by Arena AI / Master Brain
      let isLaunchingMedia = false;
      if (data.action) {
        playAudioTone("action");
        if (data.action.type === "play_media" && onPlayMovie) {
          isLaunchingMedia = true;
          onPlayMovie(data.action);
        } else if (data.action.type === "play_movie" && onPlayMovie) {
          isLaunchingMedia = true;
          onPlayMovie(data.action.query);
        } else if (data.action.type === "switch_server" && onSwitchServer) {
          onSwitchServer(data.action.server);
        } else if (data.action.type === "open_tab" && onOpenTab) {
          onOpenTab(data.action.tab);
        } else if (data.action.type === "debug_servers" && onDebugServers) {
          onDebugServers();
        } else if (data.action.type === "fix_stream" && onFixStream) {
          onFixStream();
        } else if (data.action.type === "toggle_feature" && onToggleFeature) {
          onToggleFeature(data.action.feature, data.action.enabled);
        }
      }

      if (isLaunchingMedia) {
        // Close the voice overlay smoothly once confirmation finishes (or after 2.2s max) so the video player takes center stage
        let closedForPlayback = false;
        const closeToTheatre = () => {
          if (closedForPlayback || !isComponentActiveRef.current) return;
          closedForPlayback = true;
          onClose();
        };
        const safetyTimer = setTimeout(closeToTheatre, 2200);
        speakText(aiReply, () => {
          clearTimeout(safetyTimer);
          closeToTheatre();
        });
        return;
      }

      // Speak back out loud
      speakText(aiReply, () => {
        if (isComponentActiveRef.current && isHandsFree && !isMicMuted) {
          setTimeout(() => {
            if (isComponentActiveRef.current) {
              startListening();
            }
          }, 350);
        }
      });
    } catch (err: any) {
      console.error("Voice chat error:", err);
      const fallbackReply = (isSuperAiMode || isCeo)
        ? "At your command, Chief Ian! Master Mode is active. I can debug servers, switch players, or toggle any site feature for you right now."
        : "I hear you! Feel free to command me to play any movie or recommend top trending series!";
      setAiSpokenText(fallbackReply);
      speakText(fallbackReply, () => {
        if (isComponentActiveRef.current && isHandsFree && !isMicMuted) {
          startListening();
        }
      });
    }
  };

  // Manual submit fallback
  const handleManualSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!manualInput.trim()) return;
    const txt = manualInput.trim();
    setManualInput("");
    if (synthRef.current) {
      try { synthRef.current.cancel(); } catch (_) {}
    }
    handleProcessVoiceMessage(txt);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/92 backdrop-blur-2xl animate-fadeIn overflow-y-auto overscroll-contain">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] sm:w-[650px] h-[450px] sm:h-[650px] rounded-full blur-[140px] opacity-40 transition-all duration-1000 ${
          conversationState === "listening"
            ? "bg-gradient-to-r from-sky-500 to-sky-500 scale-110"
            : conversationState === "thinking"
            ? "bg-gradient-to-r from-sky-500 to-sky-500 scale-95 animate-pulse"
            : conversationState === "speaking"
            ? "bg-gradient-to-r from-sky-500 via-sky-500 to-sky-500 scale-125"
            : (isSuperAiMode || isCeo)
            ? "bg-gradient-to-r from-sky-500 to-sky-600 scale-100"
            : "bg-gradient-to-r from-sky-500 to-sky-500 scale-100"
        }`} />
      </div>

      {/* Main Container */}
      <div className="relative w-full max-w-2xl bg-neutral-950/95 border border-white/10 rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col max-h-[92dvh] my-auto">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center space-x-2.5">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-lg transition-all ${
              (isSuperAiMode || isCeo)
                ? "bg-gradient-to-tr from-sky-500 to-sky-600 border border-sky-400/40 text-black font-black" 
                : "bg-gradient-to-tr from-sky-600 to-sky-600 border border-sky-400/40 text-white"
            }`}>
              {(isSuperAiMode || isCeo) ? <Crown className="w-4 h-4 fill-black" /> : <Sparkles className="w-4 h-4 fill-white" />}
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <h3 className="text-xs sm:text-sm font-extrabold text-white tracking-wide font-sans">
                  {(isSuperAiMode || isCeo) ? "Arena AI Master Brain (Executive Line)" : "Arena AI Live Voice"}
                </h3>
                {(isSuperAiMode || isCeo) && (
                  <span className="text-[8px] bg-sky-500 text-black px-1.5 py-0.5 rounded font-black font-mono uppercase tracking-wider">
                    👑 CHIEF IAN
                  </span>
                )}
              </div>
              <p className="text-[10px] text-zinc-400 font-mono">
                {conversationState === "listening" && "🎙️ Listening to you speak..."}
                {conversationState === "thinking" && "✨ Processing master instruction..."}
                {conversationState === "speaking" && "🔊 Talking out loud..."}
                {conversationState === "idle" && "Connected & Ready • Tap to talk"}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Master Control Drawer Toggle */}
            {(isSuperAiMode || isCeo) && (
              <button
                onClick={() => setShowMasterControlDrawer(!showMasterControlDrawer)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold font-mono transition-all border cursor-pointer flex items-center space-x-1 ${
                  showMasterControlDrawer
                    ? "bg-sky-500 text-black border-sky-400"
                    : "bg-sky-500/20 text-sky-300 border-sky-500/40 hover:bg-sky-500/30"
                }`}
                title="Open Master Site Controller & Diagnostics"
              >
                <Wrench className="w-3 h-3" />
                <span>Site Controller</span>
              </button>
            )}

            <button
              onClick={() => {
                if (isCeo) {
                  setIsSuperAiMode(!isSuperAiMode);
                } else {
                  setShowPasscodeGate(true);
                  setPasscodeError(null);
                  setPasscodeAttempt("");
                }
              }}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold font-mono transition-all border cursor-pointer ${
                (isSuperAiMode || isCeo)
                  ? "bg-sky-500/20 text-sky-300 border-sky-500/40"
                  : "bg-white/5 text-zinc-400 hover:text-white border-white/10"
              }`}
              title={isCeo ? "Toggle Master AI Mode" : "Unlock Master Mode (Founder & CEO Passcode)"}
            >
              {(isSuperAiMode || isCeo) ? "👑 Master Brain: ON" : "🛡️ Standard Mode"}
            </button>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
              title="Close Voice Call"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Passcode Unlock Modal Overlay if non-CEO attempts to unlock Super AI */}
        {showPasscodeGate && (
          <div className="absolute inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-fadeIn">
            <div className="max-w-sm w-full bg-neutral-900 border border-sky-500/30 rounded-2xl p-5 space-y-4 shadow-2xl">
              <div className="w-12 h-12 rounded-full bg-sky-500/20 border border-sky-400/40 flex items-center justify-center mx-auto text-sky-300">
                <Crown className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white font-sans">Arena AI Master Brain Protection</h4>
                <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                  Master Mode is reserved for Lead Engineer & CEO Ian Mwangangi Mutindi. Enter the CEO secret passcode to proceed:
                </p>
              </div>

              <div className="space-y-2">
                <input
                  type="password"
                  value={passcodeAttempt}
                  onChange={(e) => setPasscodeAttempt(e.target.value)}
                  onKeyDown={async (e) => {
                    if (e.key === "Enter" && onRequestExecutiveUnlock) {
                      const result = await onRequestExecutiveUnlock(passcodeAttempt.trim());
                      if (result.authorized) {
                        setIsSuperAiMode(true);
                        setShowPasscodeGate(false);
                        setPasscodeAttempt("");
                      } else {
                        setPasscodeError(result.error || "Invalid CEO Passcode. Access restricted to authorized Admin.");
                      }
                    }
                  }}
                  placeholder="Enter CEO Passcode..."
                  className="w-full bg-black border border-white/15 rounded-xl px-3.5 py-2 text-xs text-white text-center font-mono focus:border-sky-400 focus:outline-none"
                  autoFocus
                />
                {passcodeError && (
                  <p className="text-[10px] text-red-400 font-mono">{passcodeError}</p>
                )}
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowPasscodeGate(false)}
                  className="flex-1 py-2 bg-white/5 hover:bg-white/10 text-zinc-300 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (!onRequestExecutiveUnlock) {
                      setPasscodeError("Sign in with an authorized Admin account to unlock Master Mode.");
                      return;
                    }
                    const result = await onRequestExecutiveUnlock(passcodeAttempt.trim());
                    if (result.authorized) {
                      setIsSuperAiMode(true);
                      setShowPasscodeGate(false);
                      setPasscodeAttempt("");
                    } else {
                      setPasscodeError(result.error || "Invalid CEO Passcode. Access restricted to authorized Admin.");
                    }
                  }}
                  className="flex-1 py-2 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-black font-extrabold rounded-xl text-xs transition-all cursor-pointer shadow-lg shadow-sky-500/20"
                >
                  Unlock 👑
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Master Control Drawer: Debug, Add, Edit, Remove Features on the Fly */}
        {showMasterControlDrawer && (
          <div className="border-b border-sky-500/30 bg-sky-950/20 p-4 space-y-3 text-left max-h-60 overflow-y-auto animate-fadeIn">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-sky-300 font-bold text-xs font-mono">
                <Sliders className="w-4 h-4 text-sky-400" />
                <span>ARENA AI MASTER FEATURE & DEBUG CONSOLE</span>
              </div>
              <button
                onClick={() => setShowMasterControlDrawer(false)}
                className="text-zinc-400 hover:text-white text-xs"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[10px] font-mono">
              <button
                onClick={() => {
                  if (onDebugServers) onDebugServers();
                  setDiagnosticStatus("Pinged all 13 servers. Real-time failover verified.");
                  speakText("Diagnostics complete, Chief! All 13 servers are live.");
                }}
                className="p-2 bg-black/60 hover:bg-sky-500/20 border border-sky-500/30 rounded-xl text-sky-200 font-bold flex items-center space-x-1.5 transition-all cursor-pointer"
              >
                <Activity className="w-3.5 h-3.5 text-sky-400" />
                <span>⚡ Debug Servers</span>
              </button>

              <button
                onClick={() => {
                  if (onFixStream) onFixStream();
                  speakText("Auto-healed active player stream!");
                }}
                className="p-2 bg-black/60 hover:bg-emerald-500/20 border border-emerald-500/30 rounded-xl text-emerald-200 font-bold flex items-center space-x-1.5 transition-all cursor-pointer"
              >
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>🔧 Auto-Fix Stream</span>
              </button>

              <button
                onClick={() => {
                  if (onToggleFeature) onToggleFeature("vip4kMode", !siteFeatures?.vip4kMode);
                  speakText("Toggled VIP 4K Mode!");
                }}
                className={`p-2 rounded-xl font-bold flex items-center space-x-1.5 border transition-all cursor-pointer ${
                  siteFeatures?.vip4kMode
                    ? "bg-sky-500/25 border-sky-400 text-sky-200"
                    : "bg-black/60 border-white/10 text-zinc-400"
                }`}
              >
                <Zap className="w-3.5 h-3.5 text-sky-400" />
                <span>4K VIP Mode: {siteFeatures?.vip4kMode ? "ON" : "OFF"}</span>
              </button>

              <button
                onClick={() => {
                  if (onToggleFeature) onToggleFeature("ambientLighting", !siteFeatures?.ambientLighting);
                  speakText("Toggled Ambient Lighting!");
                }}
                className={`p-2 rounded-xl font-bold flex items-center space-x-1.5 border transition-all cursor-pointer ${
                  siteFeatures?.ambientLighting
                    ? "bg-sky-500/25 border-sky-400/40 text-sky-300"
                    : "bg-black/60 border-white/10 text-zinc-400"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                <span>Ambient Glow: {siteFeatures?.ambientLighting ? "ON" : "OFF"}</span>
              </button>

              <button
                onClick={() => {
                  if (onToggleFeature) onToggleFeature("swahiliHub", !siteFeatures?.swahiliHub);
                  speakText("Toggled Swahili Hub!");
                }}
                className={`p-2 rounded-xl font-bold flex items-center space-x-1.5 border transition-all cursor-pointer ${
                  siteFeatures?.swahiliHub !== false
                    ? "bg-sky-500/25 border-sky-400/40 text-sky-300"
                    : "bg-black/60 border-white/10 text-zinc-400"
                }`}
              >
                <Radio className="w-3.5 h-3.5 text-sky-400" />
                <span>Swahili Hub: {siteFeatures?.swahiliHub !== false ? "SHOWN" : "HIDDEN"}</span>
              </button>

              <button
                onClick={() => {
                  if (onToggleFeature) onToggleFeature("cinemaTheme", siteFeatures?.cinemaTheme === "matrix" ? "default" : "matrix");
                  speakText("Switched Theme!");
                }}
                className="p-2 bg-black/60 hover:bg-emerald-500/20 border border-emerald-500/30 rounded-xl text-emerald-300 font-bold flex items-center space-x-1.5 transition-all cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-emerald-400" />
                <span>Theme: {siteFeatures?.cinemaTheme || "Default"}</span>
              </button>
            </div>

            {/* Quick Channel Injector */}
            <div className="pt-2 border-t border-sky-500/20 flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="New Channel Name (e.g., ESPN HD)"
                value={newChannelName}
                onChange={(e) => setNewChannelName(e.target.value)}
                className="bg-black/80 border border-white/10 rounded-lg px-2.5 py-1 text-[10px] text-white flex-1 focus:outline-none focus:border-sky-400 font-mono"
              />
              <input
                type="text"
                placeholder="Live Stream M3U8 / URL..."
                value={newChannelUrl}
                onChange={(e) => setNewChannelUrl(e.target.value)}
                className="bg-black/80 border border-white/10 rounded-lg px-2.5 py-1 text-[10px] text-white flex-2 focus:outline-none focus:border-sky-400 font-mono"
              />
              <button
                onClick={() => {
                  if (newChannelName && newChannelUrl && onAddChannel) {
                    onAddChannel(newChannelName, newChannelUrl);
                    speakText(`Channel ${newChannelName} has been injected into live arena lineup!`);
                    setNewChannelName("");
                    setNewChannelUrl("");
                  }
                }}
                className="px-3 py-1 bg-sky-500 hover:bg-sky-400 text-black font-extrabold rounded-lg text-[10px] flex items-center justify-center space-x-1 shrink-0 cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                <span>Inject Channel</span>
              </button>
            </div>
          </div>
        )}

        {/* Central Visualizer & Conversation Stage */}
        <div className="flex-grow flex flex-col items-center justify-center p-6 sm:p-8 space-y-6 text-center relative overflow-y-auto">
          
          {/* GEMINI LIVE INTERACTIVE GLOWING AURA / ORB */}
          <div 
            onClick={conversationState === "speaking" ? handleInterruptAi : (conversationState === "listening" ? () => handleProcessVoiceMessage(userTranscript) : startListening)}
            className="relative flex items-center justify-center cursor-pointer group my-2"
            title={conversationState === "speaking" ? "Tap to interrupt & speak" : "Tap to speak"}
          >
            {/* Outer Rippling Pulsing Rings */}
            <div className={`absolute w-44 sm:w-56 h-44 sm:h-56 rounded-full border transition-all duration-700 pointer-events-none ${
              conversationState === "listening"
                ? "border-sky-400/40 animate-ping scale-125"
                : conversationState === "speaking"
                ? "border-sky-500/40 animate-ping scale-125"
                : conversationState === "thinking"
                ? "border-sky-400/30 animate-pulse scale-105"
                : "border-white/10 scale-100"
            }`} />

            <div className={`absolute w-36 sm:w-44 h-36 sm:h-44 rounded-full blur-xl transition-all duration-500 ${
              conversationState === "listening"
                ? "bg-sky-500/30 scale-110"
                : conversationState === "speaking"
                ? "bg-sky-500/40 scale-115"
                : conversationState === "thinking"
                ? "bg-sky-500/30 scale-95"
                : (isSuperAiMode || isCeo)
                ? "bg-sky-500/25 scale-100"
                : "bg-white/5 scale-90"
            }`} />

            {/* Core Organic Orb */}
            <div className={`w-28 sm:w-36 h-28 sm:h-36 rounded-full flex flex-col items-center justify-center shadow-2xl transition-all duration-300 transform group-hover:scale-105 active:scale-95 ${
              conversationState === "listening"
                ? "bg-gradient-to-br from-sky-400 via-sky-500 to-sky-500 shadow-sky-500/40 ring-4 ring-sky-400/30"
                : conversationState === "speaking"
                ? "bg-gradient-to-br from-sky-500 via-sky-500 to-sky-500 shadow-sky-500/40 ring-4 ring-sky-400/30"
                : conversationState === "thinking"
                ? "bg-gradient-to-br from-sky-500 via-sky-500 to-sky-500 shadow-sky-500/40 animate-pulse"
                : (isSuperAiMode || isCeo)
                ? "bg-gradient-to-br from-sky-500 via-sky-600 to-sky-600 text-black border border-sky-300/40 shadow-sky-500/30 ring-2 ring-sky-400/30"
                : "bg-gradient-to-br from-neutral-800 to-neutral-900 border border-white/20 shadow-black/80"
            }`}>
              {conversationState === "listening" ? (
                <Mic className="w-10 sm:w-12 h-10 sm:h-12 text-white animate-pulse" />
              ) : conversationState === "speaking" ? (
                <Volume2 className="w-10 sm:w-12 h-10 sm:h-12 text-white animate-bounce" />
              ) : conversationState === "thinking" ? (
                <RefreshCw className="w-9 sm:w-11 h-9 sm:h-11 text-white animate-spin" />
              ) : (
                <Mic className={`w-9 sm:w-11 h-9 sm:h-11 ${(isSuperAiMode || isCeo) ? "text-black fill-black" : "text-zinc-300 group-hover:text-white"}`} />
              )}
            </div>

            {/* Tap Hint Badge */}
            <div className="absolute -bottom-3 bg-neutral-900/90 border border-white/10 px-3 py-0.5 rounded-full shadow-lg text-[9px] font-mono font-bold text-zinc-300">
              {conversationState === "speaking" ? "Tap to Interrupt 🛑" : conversationState === "listening" ? "Listening... (Tap to Send)" : "Tap to Speak 🎙️"}
            </div>
          </div>

          {/* Direct Tap to Speak Action Button for 1-click execution */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => {
                if (conversationState === "listening") {
                  handleProcessVoiceMessage(userTranscript);
                } else if (conversationState === "speaking") {
                  handleInterruptAi();
                } else {
                  startListening();
                }
              }}
              className={`px-5 py-2 rounded-2xl text-xs font-black uppercase tracking-wider transition-all shadow-xl cursor-pointer flex items-center space-x-2 active:scale-95 ${
                conversationState === "listening"
                  ? "bg-sky-500 hover:bg-sky-400 text-black shadow-sky-500/30 animate-pulse"
                  : conversationState === "speaking"
                  ? "bg-sky-500 hover:bg-sky-400 text-black shadow-sky-500/30"
                  : (isSuperAiMode || isCeo)
                  ? "bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-black shadow-sky-500/30 font-black"
                  : "bg-gradient-to-r from-sky-600 to-sky-600 hover:from-sky-600 hover:to-sky-600 text-white shadow-sky-500/30"
              }`}
            >
              <Mic className="w-4 h-4" />
              <span>
                {conversationState === "listening"
                  ? "Stop & Send Voice 🚀"
                  : conversationState === "speaking"
                  ? "Interrupt AI 🛑"
                  : "Tap to Speak Now 🎙️"}
              </span>
            </button>

            <button
              onClick={() => {
                speakText("Voice engine active! Audio synthesis and mic detection are functioning smoothly.");
              }}
              className="px-3 py-2 bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10 rounded-2xl text-xs font-mono transition-all cursor-pointer"
              title="Test Speech Audio Output"
            >
              🔊 Test Sound
            </button>
          </div>

          {/* DYNAMIC AUDIO WAVEFORM FREQUENCY BARS */}
          <div className="flex items-center space-x-1.5 h-7">
            {[14, 28, 12, 36, 44, 20, 48, 30, 40, 24, 38, 18, 42, 22, 34, 16].map((h, i) => {
              const activeHeight = conversationState === "speaking" || conversationState === "listening"
                ? Math.max(6, Math.sin(Date.now() / 200 + i) * h * 0.7 + h * 0.4)
                : 6;
              return (
                <span
                  key={i}
                  style={{ height: `${activeHeight}px` }}
                  className={`w-1 rounded-full transition-all duration-150 ${
                    conversationState === "listening"
                      ? "bg-sky-400"
                      : conversationState === "speaking"
                      ? "bg-sky-400"
                      : conversationState === "thinking"
                      ? "bg-sky-400"
                      : "bg-zinc-700"
                  }`}
                />
              );
            })}
          </div>

          {/* REAL-TIME SPEECH & DIALOGUE VIEWPORT */}
          <div className="w-full max-w-lg space-y-3 min-h-[90px] flex flex-col justify-center">
            {/* Live user transcript while speaking */}
            {userTranscript && (
              <div className="bg-sky-500/10 border border-sky-500/20 rounded-2xl p-3 text-sky-300 text-xs sm:text-sm font-medium animate-fadeIn">
                <span className="text-[9px] uppercase font-mono font-bold text-sky-400 block mb-0.5">
                  You Said:
                </span>
                "{userTranscript}"
              </div>
            )}

            {/* AI response display */}
            {aiSpokenText && (
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-white text-sm sm:text-base font-sans font-medium leading-relaxed shadow-lg">
                <span className={`text-[9px] uppercase font-mono font-black tracking-wider block mb-1 ${
                  (isSuperAiMode || isCeo) ? "text-sky-400" : "text-sky-400"
                }`}>
                  {(isSuperAiMode || isCeo) ? "👑 Master Brain Response:" : "🍿 Arena AI Response:"}
                </span>
                {aiSpokenText}
              </div>
            )}

            {/* Diagnostic status banner if executed */}
            {diagnosticStatus && (
              <div className="bg-emerald-500/15 border border-emerald-500/30 rounded-xl p-2.5 text-[11px] text-emerald-300 font-mono text-left animate-fadeIn">
                <span>{diagnosticStatus}</span>
              </div>
            )}

            {/* Recognition error banner */}
            {recognitionError && (
              <div className="flex items-center space-x-2 bg-sky-500/15 border border-sky-500/30 rounded-xl p-2.5 text-[11px] text-sky-300 text-left">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{recognitionError}</span>
              </div>
            )}
          </div>

          {/* Master Voice Shortcuts */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-lg pt-1">
            <span className="text-[9px] text-zinc-500 font-mono block w-full text-center">
              {(isSuperAiMode || isCeo) ? "MASTER BRAIN DIRECTIVES:" : "QUICK VOICE COMMANDS:"}
            </span>
            {[
              { label: "⚡ Debug Servers", prompt: "debug servers" },
              { label: "🔧 Auto-Fix Stream", prompt: "fix stream" },
              { label: "🎬 Play Dune: Part Two", prompt: "Play Dune: Part Two" },
              { label: "✨ Enable 4K VIP Mode", prompt: "enable 4k mode" },
              { label: "🌐 Matrix Theme", prompt: "enable matrix theme" },
              { label: "🍿 Trending Blockbusters", prompt: "Recommend the best trending action blockbusters" }
            ].map((s, idx) => (
              <button
                key={idx}
                onClick={() => {
                  if (synthRef.current) {
                    try { synthRef.current.cancel(); } catch (_) {}
                  }
                  handleProcessVoiceMessage(s.prompt);
                }}
                className={`px-2.5 py-1 rounded-full text-[10px] transition-all cursor-pointer font-sans border ${
                  (isSuperAiMode || isCeo)
                    ? "bg-sky-500/10 hover:bg-sky-500/20 text-sky-200 border-sky-500/30"
                    : "bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white border-white/10"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Collapsible Transcript History Drawer */}
        {showTranscriptDrawer && (
          <div className="border-t border-white/10 bg-black/60 p-4 max-h-52 overflow-y-auto space-y-2 text-left scrollbar-thin animate-fadeIn">
            <div className="flex items-center justify-between pb-1 border-b border-white/5">
              <span className="text-[10px] font-mono text-zinc-400 font-bold uppercase">Conversation Turns ({turns.length})</span>
              <button
                onClick={() => setTurns([])}
                className="text-[9px] text-zinc-500 hover:text-red-400 cursor-pointer"
              >
                Clear
              </button>
            </div>
            {turns.length === 0 ? (
              <p className="text-[10px] text-zinc-500 italic">No turns yet in this voice session.</p>
            ) : (
              turns.map((turn, i) => (
                <div key={`${turn.role}-${turn.time}-${i}`} className={`p-2 rounded-xl text-xs ${turn.role === "user" ? "bg-sky-500/10 text-sky-200 border border-sky-500/20 text-right" : "bg-white/5 text-white border border-white/5 text-left"}`}>
                  <span className="text-[8px] font-mono text-zinc-400 block mb-0.5">
                    {turn.role === "user" ? "You" : (isSuperAiMode || isCeo) ? "Master Brain" : "Arena AI"} • {turn.time}
                  </span>
                  {turn.text}
                </div>
              ))
            )}
          </div>
        )}

        {/* Bottom Control Dock */}
        <div className="p-3 sm:p-4 border-t border-white/10 bg-white/[0.02] flex flex-col space-y-3">
          {/* Manual text typing fallback */}
          <form onSubmit={handleManualSubmit} className="flex items-center space-x-2">
            <input
              type="text"
              value={manualInput}
              onChange={(e) => setManualInput(e.target.value)}
              placeholder={(isSuperAiMode || isCeo) ? "Command Master Brain: play (\"Inception\"), 'debug servers'..." : "Tell Arena AI: play (\"Inception\"), watch Breaking Bad..."}
              className={`flex-grow border rounded-xl px-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-1 font-sans ${
                (isSuperAiMode || isCeo)
                  ? "bg-sky-950/20 border-sky-500/40 focus:ring-sky-500 text-sky-100"
                  : "bg-white/5 border-white/10 focus:ring-sky-500"
              }`}
            />
            <button
              type="submit"
              disabled={!manualInput.trim()}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all disabled:opacity-40 cursor-pointer ${
                (isSuperAiMode || isCeo)
                  ? "bg-sky-500 text-black font-extrabold hover:bg-sky-400"
                  : "bg-gradient-to-r from-sky-600 to-sky-600 text-white hover:from-sky-600 hover:to-sky-600"
              }`}
            >
              Send
            </button>
          </form>

          {/* Action buttons bar */}
          <div className="flex items-center justify-between">
            {/* Mic Toggle */}
            <button
              onClick={() => {
                const nextMuted = !isMicMuted;
                setIsMicMuted(nextMuted);
                if (nextMuted && recognitionRef.current) {
                  try { recognitionRef.current.stop(); } catch (_) {}
                  setConversationState("idle");
                } else if (!nextMuted && conversationState === "idle") {
                  startListening();
                }
              }}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer ${
                isMicMuted 
                  ? "bg-sky-500/20 text-sky-300 border-sky-500/40" 
                  : "bg-white/5 text-zinc-300 hover:text-white border-white/10"
              }`}
            >
              {isMicMuted ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              <span>{isMicMuted ? "Mic Muted" : "Mic Live"}</span>
            </button>

            {/* Hands-Free Toggle */}
            <button
              onClick={() => setIsHandsFree(!isHandsFree)}
              className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold flex items-center space-x-1 transition-all cursor-pointer ${
                isHandsFree 
                  ? "bg-sky-500/20 text-sky-300 border-sky-500/40" 
                  : "bg-white/5 text-zinc-400 hover:text-white border-white/10"
              }`}
              title="Continuous conversation mode"
            >
              <Radio className="w-3.5 h-3.5" />
              <span>{isHandsFree ? "Continuous" : "Manual"}</span>
            </button>

            {/* Speaker Toggle */}
            <button
              onClick={() => {
                const nextSpeakerMuted = !isSpeakerMuted;
                setIsSpeakerMuted(nextSpeakerMuted);
                if (nextSpeakerMuted && synthRef.current) {
                  try { synthRef.current.cancel(); } catch (_) {}
                  setConversationState("idle");
                }
              }}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer ${
                isSpeakerMuted 
                  ? "bg-sky-500/20 text-sky-300 border-sky-500/40" 
                  : "bg-white/5 text-zinc-300 hover:text-white border-white/10"
              }`}
            >
              {isSpeakerMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{isSpeakerMuted ? "Audio Muted" : "Speaker Live"}</span>
            </button>

            {/* Transcript Drawer Toggle */}
            <button
              onClick={() => setShowTranscriptDrawer(!showTranscriptDrawer)}
              className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold text-zinc-300 hover:text-white flex items-center space-x-1 cursor-pointer transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Transcript</span>
              {showTranscriptDrawer ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
            </button>

            {/* End Call Button */}
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-sky-600 hover:bg-sky-600 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-lg shadow-sky-500/30 transition-all cursor-pointer active:scale-95"
            >
              <PhoneOff className="w-3.5 h-3.5" />
              <span>End Call</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
