"use client";

import { MoveRight, PlayCircle } from "lucide-react";
import Button from "./ui/Button"; // On réutilise ton super bouton

export default function Hero() {
  return (
    <section className="relative pt-44 pb-24 overflow-hidden">
      {/* Background Decor - Effets de lumières diffuses */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-blue-600/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute top-40 right-0 w-72 h-72 bg-purple-600/10 blur-[100px] rounded-full -z-10 animate-pulse" />

      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Badge de nouveauté */}
        {/*     <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-xs font-medium mb-8 hover:bg-white/10 transition-colors cursor-default">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span>Powered by Next.js 15 & Zegocloud</span>
        </div> */}

        {/* Titre avec dégradé et typographie forte */}
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-[1.1]">
              Premium Video Meetings
              <span className="block mt-4 text-3xl md:text-5xl bg-gradient-to-r from-zinc-200 via-zinc-200 to-zinc-500 bg-clip-text text-transparent tracking-tight font-medium">
                Simple. Sécurisé. Rapide.
              </span>
        </h1>

        {/* Sous-titre plus aéré */}
        <p className="mt-8 text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Découvrez la nouvelle génération de collaboration. Connectez-vous avec votre équipe 
          en 4K haute définition, partout dans le monde, en un seul clic.
        </p>    

        {/* Actions principales */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            variant="primary"
            size="lg"
            href="/join"
            className="w-full sm:w-auto shadow-2xl shadow-blue-500/20"
            rightIcon={<MoveRight className="w-5 h-5" />}
          >
            Get Started for free
          </Button>

          <Button
            variant="outline"
            href="https://www.youtube.com/@RTN-Niger"
            size="lg"
            className="w-full sm:w-auto"
            leftIcon={<PlayCircle className="w-5 h-5 text-blue-400" />}
          >
            Watch Demo
          </Button>
        </div>

        {/* Petit texte de confiance sous les boutons */}
        <p className="mt-6 text-zinc-600 text-sm font-medium">
          No credit card required • Secure end-to-end encryption
        </p>

        {/* Image / Mockup Preview (Optionnel mais recommandé) */}
        <div className="mt-20 relative px-4">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-2xl rounded-3xl" />
          <div className="relative bg-zinc-900 border border-white/10 rounded-2xl aspect-video shadow-2xl overflow-hidden group">
            {/* Ici tu pourrais mettre une image de ton interface de vidéo */}
            <div className="absolute inset-0 bg-zinc-800 flex items-center justify-center text-zinc-700 font-mono italic">
              <video
                src="/relax.mp4"
                width="1920"
                height="500"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>
            {/* Overlay au survol */}
            <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </div>
    </section>
  );
}
