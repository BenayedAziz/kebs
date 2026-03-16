import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useKiosk } from '@/context/KioskContext';
import { CreditCard, Smartphone, ShieldCheck } from 'lucide-react';

export function PaymentScreen() {
  const { setScreen, cartTotal } = useKiosk();

  // Simulate payment processing
  useEffect(() => {
    const timer = setTimeout(() => {
      setScreen('confirmation');
    }, 4000); // Wait 4 seconds then auto-confirm
    
    return () => clearTimeout(timer);
  }, [setScreen]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-background relative overflow-hidden">
      
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 flex flex-col items-center max-w-xl text-center"
      >
        <div className="bg-card p-12 rounded-[3rem] shadow-2xl border border-border w-full flex flex-col items-center relative overflow-hidden">
          
          <div className="mb-8">
            <h2 className="text-2xl text-muted-foreground font-medium mb-2">Montant à régler</h2>
            <div className="text-6xl font-bold text-foreground">€{cartTotal.toFixed(2)}</div>
          </div>

          {/* Animated Payment Terminal Graphic */}
          <div className="relative w-64 h-64 flex items-center justify-center my-8">
            {/* Pulsing circles */}
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="absolute inset-0 border-[3px] border-primary/20 rounded-full"
                animate={{ 
                  scale: [1, 1.5], 
                  opacity: [0.8, 0] 
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  delay: i * 0.6,
                  ease: "easeOut"
                }}
              />
            ))}
            
            <div className="w-32 h-32 bg-primary text-primary-foreground rounded-full flex items-center justify-center z-10 shadow-lg shadow-primary/30">
              <CreditCard className="w-12 h-12" />
            </div>
          </div>

          <p className="text-2xl font-serif text-foreground mb-8">
            Approchez votre carte ou appareil
          </p>

          <div className="flex gap-6 text-muted-foreground">
            <CreditCard className="w-8 h-8" />
            <Smartphone className="w-8 h-8" />
            <ShieldCheck className="w-8 h-8" />
          </div>

        </div>

        <button 
          onClick={() => setScreen('cart')}
          className="mt-10 px-8 py-4 rounded-full border-2 border-border text-muted-foreground hover:bg-card hover:text-foreground transition-colors font-semibold text-lg"
        >
          Annuler le paiement
        </button>

      </motion.div>
    </div>
  );
}
