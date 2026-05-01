"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";

export default function VideoLightbox({
  open,
  src,
  onClose,
}: {
  open: boolean;
  src?: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const isYouTube = src?.includes("youtube.com") || src?.includes("youtu.be");

  return (
    <AnimatePresence>
      {open && src ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl aspect-video rounded-xl overflow-hidden border border-white/10 bg-ink-900"
          >
            {isYouTube ? (
              <iframe
                src={src}
                title="Demo"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                className="absolute inset-0 w-full h-full"
              />
            ) : (
              <video
                src={src}
                controls
                autoPlay
                playsInline
                className="absolute inset-0 w-full h-full"
              />
            )}
            <button
              onClick={onClose}
              aria-label="Close demo"
              className="absolute top-3 right-3 h-9 w-9 rounded-full bg-black/60 hover:bg-black text-white text-xl leading-none flex items-center justify-center"
            >
              ×
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
