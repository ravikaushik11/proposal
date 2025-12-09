import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Intro } from './sections/Intro';
import { Timeline } from './sections/Timeline';
import { Gallery } from './sections/Gallery';
import { Reasons } from './sections/Reasons';
import { Apology } from './sections/Apology';
import { Proposal } from './sections/Proposal';
import { MusicPlayer } from './components/MusicPlayer';
import { HeartRain } from './components/HeartRain';
import { SettingsPanel } from './components/SettingsPanel';
import { motion, AnimatePresence } from 'framer-motion';

import { sendNotification } from './utils/notification';

function App() {
  const [introFinished, setIntroFinished] = useState(false);
  const [heartRainActive, setHeartRainActive] = useState(false);

  const handlePropose = () => {
    setHeartRainActive(true);
    sendNotification();
    setTimeout(() => setHeartRainActive(false), 10000);
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen overflow-x-hidden text-slate-800 font-sans selection:bg-rose-200 selection:text-rose-900 transition-colors duration-500"
        style={{
          background: 'linear-gradient(to bottom right, var(--color-romantic-50), var(--color-romantic-100), var(--color-romantic-200))'
        }}
      >
        <AnimatePresence mode="wait">
          {!introFinished ? (
            <Intro key="intro" onComplete={() => setIntroFinished(true)} />
          ) : (
            <motion.main
              key="main"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="relative pb-24"
            >
              <MusicPlayer />
              <SettingsPanel />
              <HeartRain active={heartRainActive} />

              <header className="pt-20 pb-10 text-center px-4">
                <motion.h1
                  initial={{ y: -50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-rose-600 to-pink-600 mb-4 font-serif"
                >
                  For Spriha
                </motion.h1>
                <p className="text-rose-800/80 font-medium tracking-wide uppercase text-sm">Since 25-04-2022</p>
              </header>

              <Timeline />
              <Gallery />
              <Reasons />
              <Apology />
              <Proposal onPropose={handlePropose} />

              <footer className="text-center py-8 text-rose-800/60 text-sm">
                Made with ❤️ forever
              </footer>
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </ThemeProvider>
  );
}

export default App;
