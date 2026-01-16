
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { AppScreen } from './types';
import FloatingPetals from './components/FloatingPetals';
import FlipGame from './components/FlipGame';
import { Heart, ChevronRight, ChevronLeft, Star, RotateCcw, HandHeart, Zap, Play, FastForward, Sparkles } from 'lucide-react';
import confetti from 'https://cdn.skypack.dev/canvas-confetti';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.ENTRY);
  const [showPopup, setShowPopup] = useState(false);
  const [proposalStep, setProposalStep] = useState(0);
  const [finalAccepted, setFinalAccepted] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(50);

  // Mobile-safe variants (scale instead of x-offset to avoid horizontal overflow issues)
  const screenVariants: Variants = {
    initial: { opacity: 0, scale: 0.95, filter: "blur(10px)" },
    enter: { 
      opacity: 1, 
      scale: 1, 
      filter: "blur(0px)",
      transition: { 
        duration: 0.5, 
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number]
      } 
    },
    exit: { 
      opacity: 0, 
      scale: 1.05, 
      filter: "blur(10px)",
      transition: { 
        duration: 0.4, 
        ease: "easeInOut" 
      } 
    }
  };

  const nextScreen = (screen: AppScreen) => setCurrentScreen(screen);

  const triggerFireworks = () => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 50 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  const handleFinalYes = () => {
    setFinalAccepted(true);
    triggerFireworks();
  };

  const resetApp = () => {
    setFinalAccepted(false);
    setProposalStep(0);
    setShowPopup(false);
    setTypingSpeed(50);
    setCurrentScreen(AppScreen.ENTRY);
  };

  const BackButton = ({ onClick, label = "Back" }: { onClick: () => void, label?: string }) => (
    <motion.button 
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className="flex items-center gap-1 text-rose-400 font-bold px-4 py-2 rounded-full hover:bg-rose-50/50 transition-colors"
    >
      <ChevronLeft size={18} />
      <span className="text-sm uppercase tracking-wider">{label}</span>
    </motion.button>
  );

  const SpeedOption = ({ label, speed, icon: Icon }: { label: string, speed: number, icon: any }) => (
    <button
      onClick={() => setTypingSpeed(speed)}
      className={`relative z-10 flex items-center gap-1 px-3 py-2 rounded-full text-[10px] font-black uppercase transition-all flex-1 justify-center ${
        typingSpeed === speed ? 'text-white' : 'text-rose-400'
      }`}
    >
      <Icon size={12} />
      {label}
      {typingSpeed === speed && (
        <motion.div 
          layoutId="activeSpeed"
          className="absolute inset-0 bg-rose-500 rounded-full -z-10 shadow-md"
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        />
      )}
    </button>
  );

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex items-center justify-center p-4 md:p-6">
      <FloatingPetals />
      
      <AnimatePresence mode="wait">
        {/* SCREEN 1: ENTRY */}
        {currentScreen === AppScreen.ENTRY && (
          <motion.div
            key="screen1"
            variants={screenVariants}
            initial="initial"
            animate="enter"
            exit="exit"
            className="z-10 text-center w-full max-w-sm"
          >
            <motion.div 
              animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }} 
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
              className="inline-block mb-10"
            >
              <Heart size={120} fill="#f43f5e" stroke="none" className="drop-shadow-[0_15px_30px_rgba(244,63,94,0.4)]" />
            </motion.div>
            <h1 className="font-pacifico text-4xl text-rose-600 mb-12 leading-tight drop-shadow-sm">
              Only for my<br/>Bacchaa Hania ❤️
            </h1>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                nextScreen(AppScreen.WELCOME);
                setTimeout(() => setShowPopup(true), 600);
              }}
              className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white py-5 rounded-3xl text-xl font-black shadow-xl flex items-center justify-center gap-3 border-b-4 border-rose-700 active:border-b-0 transition-all"
            >
              Enter My Heart 💖
            </motion.button>
          </motion.div>
        )}

        {/* SCREEN 2: WELCOME */}
        {currentScreen === AppScreen.WELCOME && (
          <motion.div
            key="screen2"
            variants={screenVariants}
            initial="initial"
            animate="enter"
            exit="exit"
            className="z-10 w-full max-w-md"
          >
            <div className="bg-white/70 backdrop-blur-2xl p-8 rounded-[2.5rem] shadow-2xl border border-white/60 text-center">
              <AnimatePresence>
                {showPopup && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="py-6"
                  >
                    <div className="text-7xl mb-6 animate-bounce">😭❤️</div>
                    <h2 className="text-2xl font-black text-rose-700 mb-2 uppercase tracking-tight">
                      Welcome my Bacchaa Hania
                    </h2>
                    <p className="text-rose-400 font-bold italic text-lg">— Love, Shezii</p>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <div className="flex justify-between items-center mt-10">
                <BackButton onClick={() => nextScreen(AppScreen.ENTRY)} />
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => nextScreen(AppScreen.LETTER)}
                  className="bg-rose-500 text-white px-8 py-4 rounded-full font-black shadow-lg flex items-center gap-2"
                >
                  NEXT <ChevronRight size={18} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* SCREEN 3: LOVE LETTER */}
        {currentScreen === AppScreen.LETTER && (
          <motion.div
            key="screen3"
            variants={screenVariants}
            initial="initial"
            animate="enter"
            exit="exit"
            className="z-10 w-full max-w-lg"
          >
            <div className="bg-white/80 backdrop-blur-2xl p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-white/50 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 text-rose-50/50 -z-10"><Heart size={200} fill="currentColor" /></div>
              
              <h2 className="font-pacifico text-3xl text-rose-600 mb-8 text-center">Mere pyaare se Hania...</h2>
              
              <div className="text-base md:text-lg text-gray-700 leading-relaxed space-y-5 mb-10 text-center font-bold">
                <p>Mere pyaare se Hania, mera Bacchaa ❤️</p>
                <p>Aap meri zindagi ka sabse khoobsurat hissa ho. Aapki ek chhoti si smile bhi meri poori duniya roshan kar deti hai.</p>
                <p>Main wada karta hoon ke har situation mein aapka haath pakad ke rakhunga, kyunki aap sirf meri mohabbat nahi, meri poori duniya aur mera future ho Bacchaa.</p>
                <p className="font-pacifico text-xl text-rose-600 bg-rose-50/50 py-4 px-4 rounded-3xl border border-rose-100 shadow-inner leading-normal">
                  Aapka Shezii hamesha aapse bepanah pyaar karega ❤️
                </p>
              </div>

              <div className="flex justify-between items-center">
                <BackButton onClick={() => nextScreen(AppScreen.WELCOME)} />
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => nextScreen(AppScreen.GAME)}
                  className="bg-rose-500 text-white px-6 py-4 rounded-full font-black text-sm tracking-widest shadow-lg"
                >
                  NEXT ➝ GAME 💕
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* SCREEN 4: EMOJI GAME */}
        {currentScreen === AppScreen.GAME && (
          <motion.div
            key="screen4"
            variants={screenVariants}
            initial="initial"
            animate="enter"
            exit="exit"
            className="z-10 w-full max-w-md"
          >
             <div className="bg-white/70 backdrop-blur-2xl p-6 rounded-[2.5rem] shadow-2xl border border-white/50">
                <FlipGame onComplete={() => nextScreen(AppScreen.REASONS)} />
                <div className="mt-6 flex justify-start">
                  <BackButton onClick={() => nextScreen(AppScreen.LETTER)} label="Back" />
                </div>
             </div>
          </motion.div>
        )}

        {/* SCREEN 5: REASONS */}
        {currentScreen === AppScreen.REASONS && (
          <motion.div
            key="screen5"
            variants={screenVariants}
            initial="initial"
            animate="enter"
            exit="exit"
            className="z-10 w-full max-w-md"
          >
            <div className="bg-white/80 backdrop-blur-2xl p-8 rounded-[2.5rem] shadow-2xl border border-white/50">
              <h2 className="font-pacifico text-3xl text-rose-600 mb-8 text-center relative">
                Why I Love You
                <span className="block h-1.5 w-16 bg-rose-200 mx-auto rounded-full mt-2"></span>
              </h2>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Your smile",
                  "Your kindness",
                  "Your care",
                  "Aapka gussa bhi cute lagta hai",
                  "Because you are my Bacchaa forever"
                ].map((reason, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 + idx * 0.15 }}
                    className="flex items-center gap-4 text-lg text-gray-700 font-black p-4 bg-rose-50/50 rounded-2xl border border-rose-100/50 shadow-sm"
                  >
                    <div className="bg-rose-500 text-white p-2 rounded-xl shadow-md">
                      <Star size={16} fill="currentColor" />
                    </div>
                    {reason}
                  </motion.li>
                ))}
              </ul>

              <div className="flex justify-between items-center gap-2">
                <BackButton onClick={() => nextScreen(AppScreen.GAME)} label="Back" />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => nextScreen(AppScreen.PROPOSAL)}
                  className="flex-1 bg-rose-600 text-white py-4 rounded-full font-black shadow-xl animate-pulse flex items-center justify-center gap-2 border-b-4 border-rose-800"
                >
                  FINAL SURPRISE 💍
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* SCREEN 6: PROPOSAL */}
        {currentScreen === AppScreen.PROPOSAL && (
          <motion.div
            key="screen6"
            variants={screenVariants}
            initial="initial"
            animate="enter"
            exit="exit"
            className="z-10 w-full max-w-2xl px-2 flex flex-col items-center"
          >
            <div className={`w-full transition-all duration-700 ${finalAccepted ? 'scale-100' : ''} bg-white/80 backdrop-blur-2xl p-6 md:p-12 rounded-[3rem] shadow-2xl border border-white relative overflow-hidden text-center`}>
              {!finalAccepted ? (
                <>
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="mb-6"
                  >
                    <Heart size={64} fill="#f43f5e" stroke="none" className="mx-auto animate-pulse drop-shadow-lg" />
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex bg-rose-100/50 p-1.5 rounded-full mb-8 border border-rose-200/50"
                  >
                    <SpeedOption label="Slow" speed={100} icon={Play} />
                    <SpeedOption label="Normal" speed={50} icon={FastForward} />
                    <SpeedOption label="Fast" speed={20} icon={Zap} />
                  </motion.div>
                  
                  <div className="min-h-[260px] mb-10 bg-white/50 p-6 rounded-[2rem] border border-rose-100 shadow-inner">
                    <Typewriter 
                      text={`Hania… mera Bacchaa… 🥺❤️\n\nAap meri har dua ka jawaab ho, meri har khushi ka reason ho, aur meri poori zindagi ka sabse khoobsurat hissa ho.\n\nMain aapse ye wada karta hoon ke main har din aapko utna hi pyaar dunga jitna pehle din diya tha… balki usse bhi zyada.\n\nChahe duniya idhar ki udhar ho jaaye, Shezii hamesha aapka haath pakad ke rakhega Bacchaa.\n\nToh aaj, is pyaare se dil ke saath… main phir se poochta hoon… 💖`}
                      onComplete={() => setProposalStep(1)}
                      speed={typingSpeed}
                    />
                  </div>

                  <AnimatePresence>
                    {proposalStep === 1 && (
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-8"
                      >
                        <h3 className="text-2xl md:text-3xl font-black text-rose-600 px-2 leading-tight uppercase tracking-tight">
                          Hania, kya aap zindagi bhar ke liye meri ho jaogi? 💍😭❤️
                        </h3>
                        
                        <div className="flex flex-col gap-4 px-2">
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={handleFinalYes}
                            className="w-full relative group bg-gradient-to-br from-rose-500 to-pink-600 text-white py-6 rounded-3xl text-3xl font-black shadow-2xl border-b-8 border-rose-800 active:border-b-0 transition-all flex items-center justify-center gap-4"
                          >
                            <Heart fill="currentColor" size={32} />
                            YES!
                          </motion.button>

                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={handleFinalYes}
                            className="w-full bg-white text-rose-500 py-4 rounded-3xl text-sm font-black tracking-widest shadow-lg border border-rose-100 flex items-center justify-center gap-2"
                          >
                             <HandHeart size={20} />
                             ALWAYS YOUR BACCHAA
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  <div className="mt-12">
                    <BackButton 
                      onClick={() => { setProposalStep(0); nextScreen(AppScreen.REASONS); }} 
                      label="BACK TO REASONS"
                    />
                  </div>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-8 py-4"
                >
                  <motion.div 
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex justify-center gap-6"
                  >
                    <Sparkles size={40} className="text-rose-400" />
                    <Heart size={80} fill="#f43f5e" stroke="none" className="drop-shadow-2xl" />
                    <Sparkles size={40} className="text-rose-400" />
                  </motion.div>
                  <h2 className="font-pacifico text-5xl text-rose-600 leading-tight">
                    Forever<br/>Together
                  </h2>
                  <div className="text-2xl font-black text-rose-500 uppercase tracking-[0.2em] bg-rose-50 py-3 rounded-2xl border border-rose-100">
                    SHEZII ❤️ HANIA
                  </div>
                  <div className="p-8 rounded-[2rem] border-2 border-dashed border-rose-200 bg-white/50 italic font-bold text-lg text-rose-700 leading-relaxed shadow-inner">
                    "Aap meri zindagi ka sabse khoobsurat decision ho Bacchaa. I love you endlessly 😭❤️"
                  </div>
                  
                  <motion.button 
                    whileTap={{ scale: 0.9 }}
                    onClick={resetApp}
                    className="flex items-center gap-2 mx-auto text-rose-300 font-black text-xs uppercase tracking-widest pt-6"
                  >
                    <RotateCcw size={14} /> REPLAY OUR STORY
                  </motion.button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Typewriter: React.FC<{ text: string; speed?: number; onComplete?: () => void }> = ({ text, speed = 50, onComplete }) => {
  const [displayText, setDisplayText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[index]);
        setIndex((prev) => prev + 1);
      }, speed);
      return () => clearTimeout(timeout);
    } else {
      onComplete?.();
    }
  }, [index, text, onComplete, speed]);

  useEffect(() => {
    if (index === 0) setDisplayText('');
  }, [index]);

  return (
    <p className="whitespace-pre-line text-lg md:text-xl font-bold text-gray-800 leading-relaxed tracking-tight italic">
      {displayText}
      {index < text.length && (
        <motion.span 
          animate={{ opacity: [1, 0] }}
          transition={{ repeat: Infinity, duration: 0.5 }}
          className="inline-block w-2.5 h-6 bg-rose-400 ml-1 align-middle rounded-full"
        />
      )}
    </p>
  );
};

export default App;
