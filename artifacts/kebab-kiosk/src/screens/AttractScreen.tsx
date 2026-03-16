import { motion } from 'framer-motion';
import { useKiosk } from '@/context/KioskContext';
import { Utensils } from 'lucide-react';

export function AttractScreen() {
  const { setScreen } = useKiosk();

  return (
    <motion.div 
      className="relative w-full h-full flex flex-col items-center justify-center bg-black overflow-hidden cursor-pointer"
      onClick={() => setScreen('consumption')}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
    >
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/attract-bg.png)` }}
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/60 to-black/30" />
      
      {/* Warm animated glow */}
      <div className="absolute inset-0 z-10 animate-glow bg-primary/20 mix-blend-overlay pointer-events-none" />

      <div className="relative z-20 flex flex-col items-center text-center px-6">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-6 flex flex-col items-center"
        >
          <Utensils className="w-16 h-16 text-primary mb-4" />
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-white tracking-wider">
            DÖNER & CO
          </h1>
          <div className="h-1 w-24 bg-primary mt-6 mb-8 mx-auto rounded-full" />
          <p className="text-2xl md:text-3xl text-gray-200 font-light tracking-wide">
            Le Kebab, Réinventé.
          </p>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-20 z-20"
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <button className="px-12 py-6 bg-white/10 backdrop-blur-md border border-white/30 rounded-full text-white text-2xl font-medium tracking-wide shadow-[0_0_40px_rgba(139,46,26,0.5)]">
          Touchez pour Commencer
        </button>
      </motion.div>
    </motion.div>
  );
}
