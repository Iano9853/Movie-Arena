import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Mail, Check, Copy, ShieldCheck } from "lucide-react";
import { generateBrandedVerificationEmailHtml } from "../lib/brandedEmailTemplate";
import { safeCopyText, getAppOrigin } from "../lib/safeWeb";

interface BrandedEmailPreviewModalProps {
  userEmail: string;
  userName?: string;
  verificationUrl?: string;
  isOpen: boolean;
  onClose: () => void;
  onSimulateVerify?: () => void;
}

export default function BrandedEmailPreviewModal({
  userEmail,
  userName,
  verificationUrl,
  isOpen,
  onClose,
  onSimulateVerify
}: BrandedEmailPreviewModalProps) {
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<"rendered" | "code">("rendered");

  if (!isOpen) return null;

  const currentOrigin = getAppOrigin();
  const finalVerificationUrl = verificationUrl || `${currentOrigin}/?mode=verifyEmail&email=${encodeURIComponent(userEmail)}`;

  const emailHtml = generateBrandedVerificationEmailHtml({
    recipientName: userName || userEmail.split("@")[0] || "VIP Streamer",
    recipientEmail: userEmail,
    verificationUrl: finalVerificationUrl,
    appUrl: currentOrigin
  });

  const handleCopyLink = async () => {
    const ok = await safeCopyText(finalVerificationUrl);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[11000] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94 }}
          className="relative w-full max-w-4xl bg-[#090a12] border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0e101c]">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>Official Branded Verification Email</span>
                  <span className="text-[10px] font-mono font-bold bg-[#131826] text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full">
                    Movie Arena Design
                  </span>
                </h3>
                <p className="text-[11px] text-zinc-400">
                  Recipient: <span className="text-amber-300 font-mono">{userEmail}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <div className="bg-black/50 border border-white/10 rounded-xl p-0.5 flex text-xs">
                <button
                  onClick={() => setViewMode("rendered")}
                  className={`px-3 py-1 rounded-lg font-bold text-[11px] transition-all cursor-pointer ${
                    viewMode === "rendered" ? "bg-amber-500 text-black font-black" : "text-zinc-400 hover:text-black"
                  }`}
                >
                  Live Preview
                </button>
                <button
                  onClick={() => setViewMode("code")}
                  className={`px-3 py-1 rounded-lg font-bold text-[11px] transition-all cursor-pointer ${
                    viewMode === "code" ? "bg-amber-500 text-black font-black" : "text-zinc-400 hover:text-black"
                  }`}
                >
                  HTML Template
                </button>
              </div>

              <button
                onClick={onClose}
                className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-xl transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Action Bar */}
          <div className="bg-[#0c0d16] px-6 py-2.5 border-b border-white/5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center space-x-2 text-zinc-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Contains responsive layout, 11 server guide & direct verification link</span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopyLink}
                className="px-3 py-1 bg-white/5 hover:bg-white/10 text-amber-300 rounded-lg border border-amber-500/20 text-[11px] font-mono flex items-center space-x-1 cursor-pointer"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? "Copied Link!" : "Copy Sample URL"}</span>
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto bg-[#07070c] p-4 sm:p-6">
            {viewMode === "rendered" ? (
              <div className="max-w-2xl mx-auto rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                <iframe
                  srcDoc={emailHtml}
                  title="Branded Email Preview"
                  className="w-full min-h-[580px] sm:min-h-[640px] border-0 bg-[#07070c]"
                  sandbox="allow-same-origin allow-scripts allow-popups"
                />
              </div>
            ) : (
              <div className="max-w-3xl mx-auto">
                <pre className="p-4 bg-black/80 border border-white/10 rounded-2xl text-[11px] font-mono text-zinc-300 overflow-x-auto whitespace-pre-wrap selection:bg-amber-500 selection:text-black">
                  {emailHtml}
                </pre>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="px-6 py-3.5 border-t border-white/10 bg-[#0e101c] flex items-center justify-between text-xs text-zinc-400">
            <span className="font-mono text-[11px]">
              Theme: <strong className="text-amber-400">Movie Arena Dark Cinema</strong>
            </span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold cursor-pointer transition-all"
            >
              Close Preview
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
