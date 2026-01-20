"use client";

import { Play, Maximize, Volume2 } from "lucide-react";

export default function Preview() {
  return (
    <section className="relative max-w-7xl mx-auto px-6 py-20">
      {/* Glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full -z-10" />

      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-[2rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>

        <div className="relative rounded-[2rem] border border-white/10 bg-zinc-900/50 backdrop-blur-3xl p-2 md:p-4 shadow-2xl overflow-hidden shadow-blue-500/5">
          {/* Browser UI */}
          <div className="flex items-center justify-between px-4 pb-4 pt-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/40" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/40" />
            </div>
            <div className="w-12"></div>
          </div>

          <div className="regard relative overflow-hidden rounded-2xl border border-white/5 bg-black aspect-video">
            {/* BALISE VIDÉO NATIVE */}
            <video
              src="/drone.mp4"
              width="1920"
              height="500"
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            
            {/* Overlay de contrôles fictifs pour le style */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex gap-3 p-2 rounded-lg bg-black/40 backdrop-blur-md border border-white/10">
                    <Play className="w-4 h-4 fill-white text-white" />
                    <Volume2 className="w-4 h-4 text-white" />
                </div>
                <div className="p-2 rounded-lg bg-black/40 backdrop-blur-md border border-white/10">
                    <Maximize className="w-4 h-4 text-white" />
                </div>
            </div>

            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Floating Badges */}
        <div className="absolute -top-6 -right-6 hidden lg:block animate-bounce duration-[3000ms]">
          <div className="bg-zinc-900/80 backdrop-blur border border-white/10 p-4 rounded-2xl shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-sm font-medium text-white">4K Live Stream</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}