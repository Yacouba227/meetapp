"use client";

import { Star, Quote } from "lucide-react";
import Image from "next/image";
import Counter from "./Counter";

const testimonials = [
  {
    content:
      "ZegoMeet offre l'expérience vidéo la plus fluide que nous ayons jamais testée. La qualité 4K est constante, même sur les réseaux mobiles.",
    author: "Mariam Adamou",
    role: "Directrice Technique chez TechFlow",
    avatar: "/assets/undraw1.png",
  },
  {
    content:
      "Le chiffrement de bout en bout apporte à notre équipe juridique une véritable tranquillité d'esprit. Allier une telle sécurité à ce niveau d'expérience utilisateur est rare.",
    author: "David Malik",
    role: "Chef de Produit chez SecureSoft",
    avatar: "/assets/undraw2.png",
  },
  {
    content:
      "L'intégration s'est faite en un clin d'œil. Nous sommes passés de Zoom à ZegoMeet en moins d'une semaine pour tous nos échanges internes.",
    author: "Haruki Rodriguez",
    role: "Responsable Design chez CreativePulse",
    avatar: "/assets/undraw3.png",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* En-tête de section */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-5 h-5 fill-yellow-500 text-yellow-500"
              />
            ))}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 italic">
            Approuvé par des équipes de classe mondiale
          </h2>
          <p className="text-zinc-500 max-w-xl">
            Rejoignez des milliers de professionnels qui ont modernisé leur
            communication avec ZegoMeet.
          </p>
        </div>

        {/* Grille de témoignages */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="relative p-8 rounded-3xl bg-zinc-900/40 border border-white/5 hover:border-blue-500/30 transition-all duration-300 group"
            >
              <Quote className="absolute top-6 right-8 w-8 h-8 text-white/5 group-hover:text-blue-500/10 transition-colors" />

              <p className="text-zinc-300 leading-relaxed mb-8 relative z-10 italic">
                « {t.content} »
              </p>

              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-zinc-800">
                  <Image
                    src={t.avatar}
                    alt={t.author}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">{t.author}</h4>
                  <p className="text-zinc-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>



        {/* Section Statistiques et Logo Cloud */}
        <div className="mt-32 border-t border-white/5 pt-20">
          {/* Chiffres Clés */}
          {/* Chiffres Clés Animés */}
<div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
  {[
    { label: "Années d'expérience", value: 5, suffix: "+" },
    { label: "Utilisateurs actifs", value: 10, suffix: "k+" },
    { label: "Réunions par jour", value: 2500, suffix: "+" },
    { label: "Pays couverts", value: 40, suffix: "+" },
  ].map((stat, i) => (
    <div key={i} className="text-center group">
      <div className="text-4xl md:text-5xl font-black text-white mb-2 group-hover:text-blue-500 transition-colors">
        <Counter value={stat.value} suffix={stat.suffix} />
      </div>
      <div className="text-zinc-500 text-sm font-medium uppercase tracking-widest">
        {stat.label}
      </div>
    </div>
  ))}
</div>

          {/* Logo Marquee (Défilement Infini) */}
          <div className="relative flex overflow-x-hidden group">
            <div className="py-12 animate-marquee whitespace-nowrap flex items-center">
              {[...Array(2)].map((_, outerIndex) => (
                <div key={outerIndex} className="flex items-center">
                  <span className="mx-12 text-2xl font-black tracking-tighter text-white/20 hover:text-white/60 transition-colors cursor-default">
                    Novatech
                  </span>
                  <span className="mx-12 text-2xl font-black tracking-tighter text-white/20 hover:text-white/60 transition-colors cursor-default">
                    Hypertech
                  </span>
                  <span className="mx-12 text-2xl font-black tracking-tighter text-white/20 hover:text-white/60 transition-colors cursor-default">
                    Cipmen
                  </span>
                  <span className="mx-12 text-2xl font-black tracking-tighter text-white/20 hover:text-white/60 transition-colors cursor-default">
                    Qwiper
                  </span>
                  <span className="mx-12 text-2xl font-black tracking-tighter text-white/20 hover:text-white/60 transition-colors cursor-default">
                    Saratech
                  </span>
                </div>
              ))}
            </div>

            {/* Effet de fondu sur les côtés pour le défilement */}
            <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-zinc-950 to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-zinc-950 to-transparent z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
