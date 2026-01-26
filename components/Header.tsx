"use client";

import Link from "next/link";
import { Video, LogIn, User, LogOut } from "lucide-react";
import Button from "./ui/Button";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import useUser from "@/hooks/useUser";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, isAuthenticated } = useUser();
  const { logout } = useAuth();
  const router = useRouter();

  // Petit effet pour changer l'opacité au scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <header 
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b",
        isScrolled 
          ? "bg-zinc-950/80 backdrop-blur-md border-white/10 py-3" 
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110">
            <Video className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">
            meetAPP
          </span>
        </Link>

        {/* Navigation Centrale */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { name: "Accueil", href: "#" },
            { name: "Features", href: "#features" },
            { name: "Testimonials", href: "#testimonials" },            
          ].map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-blue-500 transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            // User is logged in
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 text-zinc-300 text-sm">
                <User className="w-4 h-4" />
                <span>Hi, {user?.name}</span>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleLogout}
                className="flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
              <Button variant="primary" size="sm" href="/join">
                Start a meeting
              </Button>
            </div>
          ) : (
            // User is not logged in
            <>
              <Button variant="ghost" size="sm" href="/join" className="hidden sm:flex">
                <LogIn className="w-4 h-4 mr-2" />
                Sign In
              </Button>
              <Button variant="primary" size="sm" href="/join">
                Start a meeting
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}