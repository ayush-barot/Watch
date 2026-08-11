import React, { useEffect, useState } from 'react';

export const LoadingScreen: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 120);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center text-white px-6">
      <div className="text-center space-y-6 max-w-sm">
        <h1 className="text-4xl sm:text-5xl font-extralight tracking-[0.3em] font-serif uppercase animate-pulse">
          AURELIS
        </h1>
        <p className="text-xs uppercase tracking-[0.25em] text-gray-400 font-mono">
          HOROLOGICAL STUDIO • LOADING 3D ASSETS
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-white/10 h-0.5 rounded-full overflow-hidden relative mt-8">
          <div
            className="h-full bg-gradient-to-r from-amber-500 via-amber-300 to-white transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="text-[11px] font-mono text-amber-400 tracking-widest">
          {progress}%
        </div>
      </div>
    </div>
  );
};
