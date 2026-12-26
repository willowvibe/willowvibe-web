import type { ReactNode } from "react";

/** Phone outline with a 9:20 screen. The fixed ratio holds the space while images load. */
export function PhoneFrame({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`rounded-[2.25rem] border border-white/15 bg-neutral-900 p-2 shadow-2xl ${className}`}>
      <div className="relative aspect-[9/20] w-full overflow-hidden rounded-[1.75rem] bg-black">
        {children}
      </div>
    </div>
  );
}
