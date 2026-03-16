import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useKiosk } from '@/context/KioskContext';
import { Check, Receipt } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function ConfirmationScreen() {
  const { clearCart, setScreen, consumptionMode } = useKiosk();
  const [orderNumber] = useState(Math.floor(Math.random() * 900) + 100);

  // Clear cart data when reaching this screen, but keep it mounted so we can show the order #
  useEffect(() => {
    // We clear the cart context so next order starts fresh
    clearCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFinish = () => {
    setScreen('attract');
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-primary text-primary-foreground relative overflow-hidden">
      
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-black/10 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3" />

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="z-10 flex flex-col items-center text-center max-w-2xl px-8"
      >
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
          className="w-32 h-32 bg-white text-primary rounded-full flex items-center justify-center mb-10 shadow-2xl"
        >
          <Check className="w-16 h-16 stroke-[3]" />
        </motion.div>

        <h1 className="text-6xl font-serif font-bold mb-6">Merci !</h1>
        <p className="text-2xl text-primary-foreground/80 mb-12">Votre paiement a été accepté.</p>

        {/* Receipt Ticket Graphic */}
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white text-foreground p-8 rounded-t-xl rounded-b-sm shadow-2xl relative w-full max-w-sm"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, calc(100% - 20px) calc(100% - 10px), calc(100% - 30px) 100%, calc(100% - 40px) calc(100% - 10px), calc(100% - 50px) 100%, calc(100% - 60px) calc(100% - 10px), calc(100% - 70px) 100%, calc(100% - 80px) calc(100% - 10px), calc(100% - 90px) 100%, calc(100% - 100px) calc(100% - 10px), calc(100% - 110px) 100%, calc(100% - 120px) calc(100% - 10px), calc(100% - 130px) 100%, calc(100% - 140px) calc(100% - 10px), calc(100% - 150px) 100%, calc(100% - 160px) calc(100% - 10px), calc(100% - 170px) 100%, calc(100% - 180px) calc(100% - 10px), calc(100% - 190px) 100%, calc(100% - 200px) calc(100% - 10px), calc(100% - 210px) 100%, calc(100% - 220px) calc(100% - 10px), calc(100% - 230px) 100%, calc(100% - 240px) calc(100% - 10px), calc(100% - 250px) 100%, calc(100% - 260px) calc(100% - 10px), calc(100% - 270px) 100%, calc(100% - 280px) calc(100% - 10px), calc(100% - 290px) 100%, calc(100% - 300px) calc(100% - 10px), calc(100% - 310px) 100%, calc(100% - 320px) calc(100% - 10px), calc(100% - 330px) 100%, calc(100% - 340px) calc(100% - 10px), calc(100% - 350px) 100%, calc(100% - 360px) calc(100% - 10px), calc(100% - 370px) 100%, calc(100% - 380px) calc(100% - 10px), 0 calc(100% - 10px))" }}
        >
          <div className="flex justify-center mb-4">
            <Receipt className="w-8 h-8 text-muted-foreground" />
          </div>
          <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Numéro de Commande</div>
          <div className="text-6xl font-bold font-serif text-primary mb-4">#{orderNumber}</div>
          <div className="h-px w-full border-t-2 border-dashed border-border my-4" />
          <p className="text-lg text-foreground font-medium">
            Votre commande <span className="text-primary">{consumptionMode === 'dine-in' ? 'Sur Place' : 'À Emporter'}</span> est en cours de préparation.
          </p>
          <p className="text-muted-foreground mt-2">Temps estimé : ~10 minutes</p>
        </motion.div>

        <Button 
          size="xl"
          onClick={handleFinish}
          className="mt-16 bg-white text-primary hover:bg-gray-100 px-12"
        >
          Nouvelle Commande
        </Button>
      </motion.div>
    </div>
  );
}
