"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuid } from "uuid";
import useUser from "@/hooks/useUser";
import { useAuth } from "@/hooks/useAuth";
import AuthForm from "@/components/AuthForm";
import Button from "@/components/ui/Button";
import { Video, LogOut, User } from "lucide-react";

export default function JoinPage() {
  const { user, isAuthenticated, isLoading } = useUser();
  const { getCurrentUser, logout } = useAuth();
  const [roomID, setRoomID] = useState("");
  const [showAuthForm, setShowAuthForm] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const router = useRouter();

  useEffect(() => {
    getCurrentUser();
  }, []);

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  const toggleAuthForm = () => {
    setShowAuthForm(!showAuthForm);
    setIsLogin(!isLogin);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-zinc-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (showAuthForm || !isAuthenticated) {
    return <AuthForm onToggle={toggleAuthForm} isLogin={isLogin} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-black">
      {/* Header */}
      <header className="bg-zinc-900/50 backdrop-blur-md border-b border-white/10 py-4">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Video className="text-white w-6 h-6" />
            </div>
            <span className="font-bold text-xl text-white">meetAPP</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-zinc-300">
              <User className="w-5 h-5" />
              <span className="hidden sm:inline">Welcome, {user?.name}</span>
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
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="bg-gradient-to-r from-green-300 via-blue-500 to-purple-600 bg-clip-text font-extrabold text-transparent text-4xl md:text-5xl mb-6">
            {`Passez une bonne réunion`}
          </h1>
          <h2 className="bg-gradient-to-r from-green-300 via-blue-500 to-purple-600 bg-clip-text font-extrabold text-transparent text-4xl md:text-5xl mb-8">
            <span className="block">avec les membres de l'équipe</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            Connectez-vous instantanément avec votre équipe grâce à notre plateforme de vidéo-conférence sécurisée
          </p>
        </div>

        <div className="bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <div className="space-y-6">
            <div>
              <label htmlFor="roomid" className="block text-sm font-medium text-zinc-300 mb-3">
                Room ID (Optionnel)
              </label>
              <div className="flex gap-3">
                <input
                  id="roomid"
                  type="text"
                  value={roomID}
                  onChange={(e) => setRoomID(e.target.value)}
                  className="flex-1 px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Entrez l'ID de la salle ou laissez vide pour en créer une nouvelle"
                />
                <Button
                  variant="primary"
                  onClick={() => router.push(`/room/${roomID || uuid()}`)}
                  disabled={!roomID.trim()}
                  className="whitespace-nowrap"
                >
                  Rejoindre
                </Button>
              </div>
            </div>

            <div className="text-center pt-4">
              <Button
                variant="outline"
                size="lg"
                onClick={() => router.push(`/room/${uuid()}`)}
                className="w-full sm:w-auto"
              >
                Créer une nouvelle réunion
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
