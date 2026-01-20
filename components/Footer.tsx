import Link from "next/link";
import { Github, Twitter, Linkedin, Video } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Product",
      links: [
        { name: "Features", href: "#features" },
        { name: "Join Meeting", href: "/join" },
        { name: "Create Room", href: "/join" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "#" },
        { name: "Privacy Policy", href: "#" },
        { name: "Terms of Service", href: "#" },
      ],
    },
    {
      title: "Social",
      links: [
        { name: "Twitter", href: "#", icon: Twitter },
        { name: "GitHub", href: "#", icon: Github },
        { name: "LinkedIn", href: "#", icon: Linkedin },
      ],
    },
  ];

  return (
    <footer className="mt-32 border-t border-zinc-900 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12">
                <Video className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                ZegoMeet
              </span>
            </Link>
            <p className="text-zinc-500 max-w-xs leading-relaxed">
              meetAPP est en train d'elever la collaboration virtuelle avec une latence ultra-basse et 
              une qualité de vidéo 4K cristalline.
            </p>
          </div>

          {/* Links Columns */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-semibold mb-6">{section.title}</h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href} 
                      className="text-zinc-500 hover:text-blue-400 transition-colors flex items-center gap-2 group"
                    >
                      {"icon" in link && link.icon && <link.icon size={16} />}
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-600 text-sm">
            © {currentYear} meetAPP Inc. Conçu pour l'avenir du travail.
          </p>
          
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-zinc-500 text-xs font-medium uppercase tracking-widest">
              Tous les systèmes sont opérationnels
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}