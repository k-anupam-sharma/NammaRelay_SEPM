"use client";

import React, { useEffect, useState } from "react";
import Script from "next/script";
import { Mic, Minimize2, Radio, X } from "lucide-react";

const DEFAULT_AGENT_ID = "agent_7201m9gnnvhefzh89vhgeyh5e59b";

function extractAgentId(): string {
  const raw =
    process.env.NEXT_PUBLIC_VOICE_AGENT_URL ||
    `https://elevenlabs.io/app/talk-to?agent_id=${DEFAULT_AGENT_ID}`;
  const match = raw.match(/agent_id=([a-zA-Z0-9_-]+)/);
  return match ? match[1] : DEFAULT_AGENT_ID;
}

export function triggerOpenVoiceWidget() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("nammarelay:open-voice-widget"));
  }
}

export function ElevenLabsVoiceWidget() {
  const agentId = extractAgentId();
  const [open, setOpen] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [statusText, setStatusText] = useState("Ready for voice commands");

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      setStatusText("Voice widget active — click the mic to talk");
    };
    window.addEventListener("nammarelay:open-voice-widget", onOpen);
    return () => window.removeEventListener("nammarelay:open-voice-widget", onOpen);
  }, []);

  return (
    <>
      <Script
        src="https://unpkg.com/@elevenlabs/convai-widget-embed"
        strategy="afterInteractive"
        onLoad={() => setScriptLoaded(true)}
      />

      {/* Compact Floating Launcher when closed */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open NammaRelay Voice Assistant"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-ink text-white text-xs sm:text-sm font-bold shadow-xl border border-white/15 hover:bg-slate-800 transition"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-safeMint opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-safeMint" />
          </span>
          <Mic className="w-4 h-4 text-amberSignal" />
          <span>Voice Assistant</span>
        </button>
      )}

      {/* Embedded ElevenLabs ConvAI Widget + Conversation Tracker Panel */}
      {open && (
        <div className="fixed bottom-5 right-5 z-50 w-[340px] sm:w-[370px] rounded-3xl bg-white text-ink shadow-2xl border border-slate-200 overflow-hidden">
          <div className="px-4 py-3 bg-ink text-white flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-safeMint animate-pulse" />
              <div>
                <div className="text-xs font-bold leading-tight">NammaRelay Voice Guide</div>
                <div className="text-[10px] text-slate-300 font-mono">{statusText}</div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Minimize voice widget"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition"
              >
                <Minimize2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Close voice widget"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="p-4 bg-canvas space-y-3">
            <p className="text-xs text-slatecopy leading-relaxed">
              Speak naturally in <strong>English, Kannada, or Hindi</strong>. Your voice
              conversation stays right here and calls NammaRelay&apos;s live coordination brain.
            </p>

            <div className="min-h-[120px] rounded-2xl bg-white border border-slate-200 p-3 flex flex-col items-center justify-center">
              {!scriptLoaded && (
                <div className="text-xs text-slatecopy font-mono">
                  Loading ElevenLabs Voice Widget...
                </div>
              )}
              {React.createElement("elevenlabs-convai", {
                "agent-id": agentId,
                variant: "expanded",
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
