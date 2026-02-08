import React from 'react';
import { PresentationSelector } from './components/PresentationSelector';
import { PodcastPlayer } from './components/PodcastPlayer';
import { GeminiChat } from './components/GeminiChat';
import { ClayCard, ClayButton } from './components/ClayComponents';
import { PRESENTATIONS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen relative overflow-hidden pb-20">
      
      {/* Background Blobs (Clay Physics) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] h-[60vh] w-[60vh] rounded-full blur-3xl bg-[#8B5CF6]/10 animate-clay-float"></div>
        <div className="absolute top-[20%] right-[-10%] h-[70vh] w-[70vh] rounded-full blur-3xl bg-[#EC4899]/10 animate-clay-float-delayed"></div>
        <div className="absolute bottom-[-10%] left-[20%] h-[50vh] w-[50vh] rounded-full blur-3xl bg-[#0EA5E9]/10 animate-clay-float"></div>
      </div>

      {/* Navigation / Header */}
      <nav className="w-full px-6 py-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
             {/* User's Logo (Loki) */}
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#7C3AED] shadow-lg">
                <img src="/assets/LokiLogoTransparent.png" alt="Loki Logo" className="w-full h-full object-cover" onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://ui-avatars.com/api/?name=IT&background=7C3AED&color=fff&size=100";
                }} />
            </div>
            <span className="font-nunito font-black text-2xl tracking-tight text-[#332F3A]">IT-portalen <span className="text-[#7C3AED]">Loki</span></span>
        </div>
        <div className="hidden sm:block">
            <ClayButton variant="secondary" onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}>
                Spør AI-Mentoren
            </ClayButton>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 space-y-24 mt-8">

        {/* Hero Section */}
        <section className="text-center space-y-6 relative">
            <div className="inline-block px-4 py-2 rounded-full bg-white/50 border border-white/60 text-[#7C3AED] font-bold text-sm mb-4 shadow-sm">
                👋 Hei IT-klassen!
            </div>
            <h1 className="text-5xl sm:text-7xl font-black font-nunito leading-[1.1] text-[#332F3A]">
                Fremtiden er her.<br/>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#7C3AED] to-[#DB2777]">
                    AI & Agenter 2025
                </span>
            </h1>
            <p className="text-lg sm:text-xl text-[#635F69] max-w-2xl mx-auto leading-relaxed">
                Slutt å skrive, begynn å kode. Her er alt du trenger for å overleve det neste paradigmeskiftet.
            </p>
        </section>

        {/* Section 1: Presentations */}
        <section className="space-y-8">
            <div className="flex items-center gap-4">
                <div className="h-10 w-2 bg-gradient-to-b from-[#7C3AED] to-[#DB2777] rounded-full"></div>
                <h2 className="text-3xl font-extrabold text-[#332F3A]">Presentasjoner</h2>
            </div>
            <PresentationSelector presentations={PRESENTATIONS} />
        </section>

        {/* Section 3: Podcast */}
        <section className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
                <h2 className="text-4xl font-black text-[#332F3A] leading-tight">
                    Hør praten om <span className="text-[#0EA5E9]">Askepott-effekten</span>
                </h2>
                <p className="text-[#635F69] text-lg leading-relaxed">
                    Hvorfor velger vi de modellene vi gjør? Er det pris eller kvalitet? Hør sammendraget av 100 billioner datapunkter på øret.
                </p>
                <PodcastPlayer />
            </div>
            
            {/* Decorative 3D Elements using CSS shapes/shadows */}
            <div className="relative h-64 md:h-full hidden md:flex items-center justify-center">
                <div className="absolute w-48 h-48 bg-[#A78BFA] rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-clay-float"></div>
                <div className="absolute w-48 h-48 bg-[#F472B6] rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-clay-float-delayed left-20"></div>
                <ClayCard className="rotate-3 !bg-white/80 w-64 text-center">
                    <span className="text-4xl">🎧</span>
                    <p className="font-bold mt-2">Podcast</p>
                    <p className="text-xs text-gray-500">Episode 42</p>
                </ClayCard>
            </div>
        </section>

        {/* Section 4: Gemini Chat */}
        <section className="space-y-8">
            <div className="text-center space-y-4">
                <h2 className="text-4xl font-black text-[#332F3A]">Lurer du på noe?</h2>
                <p className="text-[#635F69]">Loki har lest alle lysarkene og hørt hele podcasten. Test ham!</p>
            </div>
            <div className="max-w-3xl mx-auto">
                <GeminiChat />
            </div>
        </section>

        {/* Footer */}
        <footer className="text-center pt-20 pb-10 text-[#635F69]/60 text-sm font-medium">
            <p>© 2025 Krokeide VGS - IT Klassen</p>
            <p className="mt-2">Designet med 💜 og Claymorphism</p>
        </footer>

      </main>
    </div>
  );
};

export default App;