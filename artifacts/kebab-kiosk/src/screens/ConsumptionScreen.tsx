import { motion } from 'framer-motion';
import { useKiosk } from '@/context/KioskContext';
import { UtensilsCrossed, ShoppingBag } from 'lucide-react';
import { cn } from '@/components/ui/Button';

export function ConsumptionScreen() {
  const { setScreen, setConsumptionMode } = useKiosk();

  const handleSelect = (mode: 'dine-in' | 'takeaway') => {
    setConsumptionMode(mode);
    setScreen('menu');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      className="w-full h-full flex flex-col items-center justify-center p-8 bg-background relative"
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0 }}
      variants={containerVariants}
    >
      <div 
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-multiply"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/wood-texture.png)` }}
      />

      <motion.div variants={itemVariants} className="text-center mb-16 relative z-10 flex flex-col items-center">
        <img
          src={`${import.meta.env.BASE_URL}images/logo-kebs.png`}
          alt="KEB'S"
          className="h-20 w-auto mb-6"
        />
        <h2 className="text-4xl font-serif text-foreground mb-3">Bienvenue chez KEB'S</h2>
        <p className="text-2xl text-muted-foreground">Comment souhaitez-vous déguster aujourd'hui ?</p>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-8 w-full max-w-5xl relative z-10">
        <motion.button
          variants={itemVariants}
          onClick={() => handleSelect('dine-in')}
          className="flex-1 bg-card border-2 border-border rounded-3xl p-12 flex flex-col items-center gap-8 hover:border-primary hover:shadow-2xl transition-all duration-300 group"
        >
          <div className="w-40 h-40 rounded-full bg-secondary/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/10 transition-transform duration-300">
            <UtensilsCrossed className="w-20 h-20 text-secondary group-hover:text-primary transition-colors" />
          </div>
          <span className="text-4xl font-serif font-bold text-foreground">Sur Place</span>
        </motion.button>

        <motion.button
          variants={itemVariants}
          onClick={() => handleSelect('takeaway')}
          className="flex-1 bg-card border-2 border-border rounded-3xl p-12 flex flex-col items-center gap-8 hover:border-primary hover:shadow-2xl transition-all duration-300 group"
        >
          <div className="w-40 h-40 rounded-full bg-accent/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/10 transition-transform duration-300">
            <ShoppingBag className="w-20 h-20 text-accent group-hover:text-primary transition-colors" />
          </div>
          <span className="text-4xl font-serif font-bold text-foreground">À Emporter</span>
        </motion.button>
      </div>
      
      <motion.button 
        variants={itemVariants}
        className="absolute bottom-10 left-10 text-muted-foreground text-xl flex items-center gap-2 hover:text-foreground"
        onClick={() => setScreen('attract')}
      >
        Retour
      </motion.button>
    </motion.div>
  );
}
