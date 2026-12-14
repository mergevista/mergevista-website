"use client";

import Player from "@vimeo/player";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { productDemo } from "../lib/productDemo";

type VimeoDemoPlayerProps = {
  autoplay?: boolean;
};

export default function VimeoDemoPlayer({ autoplay = false }: VimeoDemoPlayerProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<Player | null>(null);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    if (!iframeRef.current) return;
    const player = new Player(iframeRef.current);
    playerRef.current = player;
    const showMergeVistaEndScreen = () => setEnded(true);
    player.on("ended", showMergeVistaEndScreen);
    return () => {
      player.off("ended", showMergeVistaEndScreen);
      playerRef.current = null;
    };
  }, []);

  const replay = async () => {
    setEnded(false);
    await playerRef.current?.setCurrentTime(0);
    await playerRef.current?.play();
  };

  return (
    <div className="@container relative h-full w-full bg-zinc-950">
      <iframe
        ref={iframeRef}
        className="h-full w-full"
        src={`${productDemo.embedUrl}&autoplay=${autoplay ? "1" : "0"}&title=0&byline=0&portrait=0&dnt=1`}
        title="MergeVista product demo"
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
      {ended && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950 px-3 text-center text-white @sm:px-6">
          <p className="text-xs font-semibold tracking-[0.14em] text-zinc-400">
            MergeVista PRODUCT OVERVIEW
          </p>
          <p className="mt-2 max-w-2xl text-lg font-medium leading-tight tracking-[-0.03em] @sm:mt-4 @sm:text-2xl @2xl:text-4xl">
            Ready to connect strategy directly to execution?
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 @sm:mt-7 @sm:gap-3">
            <button
              type="button"
              onClick={replay}
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-zinc-700 px-2.5 text-xs font-medium transition hover:bg-zinc-900 @sm:h-11 @sm:gap-2 @sm:px-5 @sm:text-sm"
            >
              <RotateCcw className="size-4" />
              Replay
            </button>
            <Link
              href="/book-a-demo"
              className="inline-flex h-10 items-center gap-1.5 rounded-md bg-white px-2.5 text-xs font-medium text-zinc-950 transition hover:bg-zinc-100 @sm:h-11 @sm:gap-2 @sm:px-5 @sm:text-sm"
            >
              Book a guided demo
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
