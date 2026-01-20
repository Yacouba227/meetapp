"use client";

import { Shield, Video, Users } from "lucide-react";

const features = [
  {
    icon: Video,
    title: "Ultra HD Qualité",
    desc: "Bénéficiez d'une vidéoconférence 4K d'une clarté cristalline avec une latence ultra faible, même sur des connexions plus lentes.",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    icon: Shield,
    title: "Sécurisé dès la conception",
    desc: "Votre confidentialité est notre priorité. Chaque réunion est protégée par une chiffrement de bout en bout d'industrie.",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Users,
    title: "Salles Scalables",
    desc: "De petites réunions de team syncs aux grands événements de town halls. Hôtez jusqu'à 500 participants sans perte de performance.",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Petit effet de lumière en arrière-plan */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-blue-600/5 blur-[120px] rounded-full -z-10" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-blue-500 font-semibold tracking-wider uppercase text-sm">
            Fonctionnalités
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Conçu pour les équipes modernes
          </h3>
          <p className="text-zinc-500 max-w-2xl mx-auto text-lg">
            Des outils puissants pour vous aider à collaborer efficacement, que vous soyez partout dans le monde.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, index) => (
            <div
              key={f.title}
              className="group relative rounded-3xl bg-zinc-900/40 border border-white/5 p-8 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:-translate-y-2"
            >
              {/* Overlay de dégradé au survol */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className={`w-12 h-12 rounded-2xl ${f.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <f.icon className={`${f.color} w-6 h-6`} />
              </div>

              <h3 className="font-bold text-xl text-white mb-3 group-hover:text-blue-400 transition-colors">
                {f.title}
              </h3>
              
              <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
                {f.desc}
              </p>

              {/* Petite ligne décorative en bas qui s'anime au survol */}
              <div className="mt-6 w-0 h-[2px] bg-blue-500 group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}