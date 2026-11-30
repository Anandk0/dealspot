"use client";
import { useEffect, useState } from "react";
import { User, X } from "lucide-react";

/**
 * Round avatar for another user. With a picture it is a button that opens a
 * full-size lightbox (same look as ImageGallery); without one it shows the
 * User icon fallback.
 */
export default function UserAvatar({
  src,
  name,
  className = "w-12 h-12",
}: {
  src?: string | null;
  name?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const has = !!src && !failed;
  const alt = name ? `${name} profile picture` : "Profile picture";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!has) {
    return (
      <div className={`${className} bg-muted rounded-full flex items-center justify-center shrink-0`}>
        <User size={20} strokeWidth={1.5} className="text-muted-foreground" aria-hidden="true" />
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`${className} rounded-full overflow-hidden bg-muted shrink-0 focus-visible:ring-2 focus-visible:ring-ring`}
        aria-label={`View ${alt}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src!} alt={alt} className="w-full h-full object-cover" onError={() => setFailed(true)} />
      </button>
      {open && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
            aria-label="Close"
          >
            <X size={22} />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src!}
            alt={alt}
            className="max-w-[92vw] max-h-[85vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
