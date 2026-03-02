import React, { useState, useEffect } from 'react'
import { Splash } from './components/Splash'
import { Onboarding } from './components/Onboarding'

function App() {
  const [screen, setScreen] = useState<'splash' | 'onboarding' | 'home'>('splash');

  useEffect(() => {
    if (screen === 'splash') {
      const timer = setTimeout(() => {
        setScreen('onboarding');
      }, 3500); // 3.5 seconds splash
      return () => clearTimeout(timer);
    }
  }, [screen]);

  return (
    <div className="h-screen w-full bg-background-dark text-creamy-gold font-sans antialiased select-none">
      {screen === 'splash' && <Splash />}
      {screen === 'onboarding' && (
        <Onboarding onComplete={() => setScreen('home')} />
      )}
      {screen === 'home' && (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center space-y-8 animate-in fade-in duration-1000">
          <h1 className="text-4xl font-display font-bold gold-glow">환영합니다!</h1>
          <p className="text-xl text-slate-300 font-light max-w-md italic">
            "검토되지 않은 삶은 살 가치가 없다."<br />— 소크라테스
          </p>
          <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-accent-gold/40 to-transparent" />
          <button
            onClick={() => setScreen('splash')}
            className="px-8 py-3 rounded-full border border-accent-gold/30 text-accent-gold hover:bg-accent-gold/10 transition-colors tracking-widest text-sm uppercase"
          >
            다시보기
          </button>
        </div>
      )}
    </div>
  )
}

export default App
