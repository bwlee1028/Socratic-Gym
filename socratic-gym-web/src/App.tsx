import { useState, useEffect } from 'react'
import { Splash } from './components/Splash'
import { Onboarding } from './components/Onboarding'
import { Home } from './components/Home'
import { Chat } from './components/Chat'
import { Insight } from './components/Insight'

type Screen = 'splash' | 'onboarding' | 'home' | 'chat' | 'insight';

function App() {
  const [screen, setScreen] = useState<Screen>('splash');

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
        <Home
          onStartChat={() => setScreen('chat')}
          onOpenInsight={() => setScreen('insight')}
        />
      )}
      {screen === 'chat' && (
        <Chat onBack={() => setScreen('home')} />
      )}
      {screen === 'insight' && (
        <Insight onBack={() => setScreen('home')} />
      )}
    </div>
  )
}

export default App
