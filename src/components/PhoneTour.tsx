"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import Image from "next/image";
import { PhoneFrame } from "@/components/PhoneFrame";
import type { Demo } from "@/lib/demos";

/** Click-through tour of real app screens. All content comes from `demo`. */
export function PhoneTour({ demo }: { demo: Demo }) {
  const { steps } = demo;
  const [index, setIndex] = useState(0);
  // Until the visitor shows interest only the first screen is loaded.
  const [engaged, setEngaged] = useState(false);
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const tapRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const tapHadFocus = useRef(false);

  const step = steps[index];
  const upcoming = engaged ? steps[index + 1] : undefined;
  const isLast = index === steps.length - 1;

  const goTo = (target: number) => {
    if (target < 0 || target >= steps.length) return;
    tapHadFocus.current = document.activeElement !== null && document.activeElement === tapRef.current;
    setEngaged(true);
    setIndex(target);
  };

  // The tap area goes away on steps without one; keep keyboard focus in the player.
  useEffect(() => {
    if (tapHadFocus.current && !steps[index].tap) nextRef.current?.focus();
    tapHadFocus.current = false;
  }, [index, steps]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    goTo(index + (event.key === "ArrowRight" ? 1 : -1));
  };

  const screens = upcoming ? [step, upcoming] : [step];

  return (
    <div
      role="group"
      aria-label={`${demo.app} guided tour`}
      onKeyDown={onKeyDown}
      onPointerEnter={() => setEngaged(true)}
      onFocus={() => setEngaged(true)}
      className="grid justify-items-center gap-5 md:grid-cols-[300px_minmax(0,24rem)] md:justify-center md:gap-x-12"
    >
      {/* Above the phone on small screens, so the text is in view while tapping. */}
      <div className="w-full max-w-sm text-center md:col-start-2 md:row-start-1 md:self-end md:text-left">
        <p className="font-mono text-xs text-brand-300">
          Step {index + 1} of {steps.length}
        </p>
        <div className="mt-2 min-h-36 md:mt-4 md:min-h-40">
          <h2 className="text-xl font-bold tracking-tight md:text-3xl">{step.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-300 md:mt-3 md:text-base">{step.caption}</p>
        </div>
      </div>

      <PhoneFrame className="w-full max-w-[280px] md:col-start-1 md:row-span-2 md:row-start-1 md:max-w-[300px]">
        {screens.map((screen, position) =>
          failed[screen.image] ? (
            position === 0 && (
              <p key={screen.image} className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm text-gray-300">
                {screen.alt}
              </p>
            )
          ) : (
            <Image
              key={screen.image}
              src={screen.image}
              alt={position === 0 ? screen.alt : ""}
              aria-hidden={position === 0 ? undefined : true}
              fill
              sizes="300px"
              unoptimized
              preload={!engaged && index === 0}
              loading={engaged || index > 0 ? "eager" : undefined}
              onError={() => setFailed((current) => ({ ...current, [screen.image]: true }))}
              className={`object-cover ${position === 0 ? "" : "opacity-0"}`}
            />
          ),
        )}
        {step.tap && (
          <button
            ref={tapRef}
            type="button"
            aria-label={step.tap.label}
            onClick={() => goTo(index + 1)}
            style={{
              left: `${step.tap.x}%`,
              top: `${step.tap.y}%`,
              width: `${step.tap.w}%`,
              height: `${step.tap.h}%`,
            }}
            className="absolute z-10 cursor-pointer rounded-xl focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-2 focus-visible:outline-brand-600"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-xl border-[3px] border-brand-500 bg-brand-400/15 shadow-[0_0_0_2px_rgba(10,18,14,0.55)] motion-safe:animate-pulse"
            />
          </button>
        )}
      </PhoneFrame>

      <div className="w-full max-w-sm md:col-start-2 md:row-start-2 md:self-start">
        <div className="flex justify-center gap-3 md:justify-start">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/20 px-5 text-sm font-bold text-gray-200 transition-colors hover:border-white/40 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft size={16} aria-hidden="true" /> Back
          </button>
          <button
            ref={nextRef}
            type="button"
            onClick={() => goTo(isLast ? 0 : index + 1)}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-400 px-5 text-sm font-bold text-black transition-colors hover:bg-brand-300"
          >
            {isLast ? "Start again" : "Next"}
            {isLast ? <RotateCcw size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
          </button>
        </div>
        <p aria-live="polite" className="sr-only">
          {engaged && (index > 0 || failed[step.image]) ? `Step ${index + 1} of ${steps.length}: ${step.title}. ${step.caption}` : ""}
        </p>
      </div>
    </div>
  );
}
