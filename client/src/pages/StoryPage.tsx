import React from 'react';
import { Compass, Shield, Award, Sparkles } from 'lucide-react';

export const StoryPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20 px-6 sm:px-8">
      <div className="max-w-4xl mx-auto space-y-16">
        <div className="text-center space-y-4 border-b border-white/10 pb-12">
          <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.25em] text-amber-400 font-mono bg-amber-500/10 px-4 py-1.5 rounded-full border border-amber-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>HERITAGE & HOROLOGY</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extralight uppercase tracking-wider font-serif">
            OUR STORY
          </h1>
          <p className="text-sm text-gray-400 font-light max-w-xl mx-auto leading-relaxed">
            Founded on the relentless pursuit of mechanical perfection and futuristic luxury aesthetics.
          </p>
        </div>

        <div className="space-y-12 text-sm text-gray-300 font-light leading-relaxed">
          <div className="bg-zinc-900/60 p-8 sm:p-12 rounded-3xl border border-white/10 space-y-4 backdrop-blur-md">
            <h2 className="text-2xl font-extralight text-white font-serif uppercase tracking-wider">
              GENEVA HERITAGE • FUTURE ARCHITECTURE
            </h2>
            <p>
              AURELIS was established to bridge the gap between classical Swiss horology and futuristic, minimal tech design language. We view time not merely as seconds passing, but as a canvas of engineering art.
            </p>
            <p>
              Every timepiece is sculpted from Grade 5 titanium or surgical 316L stainless steel, fitted with box-curved sapphire crystals, and tested under 30 atmospheres of pressure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-zinc-900/60 p-8 rounded-3xl border border-white/10 space-y-3">
              <Compass className="w-8 h-8 text-amber-400 stroke-[1.2]" />
              <h3 className="text-lg font-light text-white uppercase tracking-wider">IN-HOUSE CALIBERS</h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Proprietary automatic movements with anti-magnetic silicon escapements and 72-hour power reserves.
              </p>
            </div>

            <div className="bg-zinc-900/60 p-8 rounded-3xl border border-white/10 space-y-3">
              <Shield className="w-8 h-8 text-amber-400 stroke-[1.2]" />
              <h3 className="text-lg font-light text-white uppercase tracking-wider">SAPPHIRE OPTICS</h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Double anti-reflective crystal domes ensuring optical clarity from any viewing angle.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
