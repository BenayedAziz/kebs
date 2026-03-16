import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useKiosk, Customizations } from '@/context/KioskContext';
import { CUSTOMIZATION_DATA } from '@/data/menu';
import { ArrowLeft, Check } from 'lucide-react';
import { Button, cn } from '@/components/ui/Button';

const STEPS = ['Base', 'Protéine', 'Garnitures', 'Sauces'];

export function CustomizeScreen() {
  const { currentItemToCustomize, setScreen, addToCart } = useKiosk();
  const [step, setStep] = useState(0);
  
  const [selections, setSelections] = useState<Customizations>({
    base: '',
    protein: undefined,
    garnishes: [...CUSTOMIZATION_DATA.garnishes],
    sauces: []
  });

  if (!currentItemToCustomize) return null;

  const currentPrice = currentItemToCustomize.price + (selections.protein?.price || 0);

  const toggleGarnish = (garnish: string) => {
    setSelections(prev => ({
      ...prev,
      garnishes: prev.garnishes.includes(garnish) 
        ? prev.garnishes.filter(g => g !== garnish)
        : [...prev.garnishes, garnish]
    }));
  };

  const toggleSauce = (sauceId: string) => {
    setSelections(prev => {
      const isSelected = prev.sauces.includes(sauceId);
      if (isSelected) {
        return { ...prev, sauces: prev.sauces.filter(id => id !== sauceId) };
      } else {
        if (prev.sauces.length >= 2) return prev;
        return { ...prev, sauces: [...prev.sauces, sauceId] };
      }
    });
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      if (step === 0 && !selections.base) return;
      if (step === 1 && !selections.protein) return;
      setStep(step + 1);
    } else {
      addToCart(currentItemToCustomize, selections, 1);
      setScreen('menu');
    }
  };

  const isNextDisabled = () => {
    if (step === 0 && !selections.base) return true;
    if (step === 1 && !selections.protein) return true;
    return false;
  };

  return (
    <div className="w-full h-full flex flex-col bg-background">
      {/* Header */}
      <header className="h-24 bg-card border-b border-border px-8 flex items-center gap-6 shrink-0 z-20 shadow-sm">
        <button 
          onClick={() => step === 0 ? setScreen('menu') : setStep(step - 1)}
          className="w-12 h-12 rounded-full bg-muted flex items-center justify-center hover:bg-border transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-4">
          <img 
            src={`${import.meta.env.BASE_URL}images/broche-kebs.png`}
            alt="KEB'S"
            className="h-10 w-auto"
          />
          <div>
            <h2 className="text-sm text-muted-foreground font-semibold uppercase tracking-wider mb-1">Personnalisation</h2>
            <h1 className="text-3xl font-serif font-bold text-foreground">{currentItemToCustomize.name}</h1>
          </div>
        </div>
      </header>

      {/* Stepper */}
      <div className="flex px-8 py-6 gap-2 shrink-0 bg-background z-10 border-b border-border/50">
        {STEPS.map((s, i) => (
          <div key={s} className="flex-1 flex flex-col gap-2">
            <div className={cn(
              "h-2 w-full rounded-full transition-colors duration-300",
              i <= step ? "bg-primary" : "bg-muted"
            )} />
            <span className={cn(
              "text-sm font-semibold uppercase tracking-wider",
              i <= step ? "text-primary" : "text-muted-foreground"
            )}>{s}</span>
          </div>
        ))}
      </div>

      {/* Content */}
      <main className="flex-1 overflow-y-auto p-8 relative kiosk-scroll">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-4xl mx-auto"
          >
            
            {/* STEP 0: BASE */}
            {step === 0 && (
              <div className="space-y-6">
                <h3 className="text-3xl font-serif mb-8">Choisissez votre base</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {CUSTOMIZATION_DATA.bases.map(b => (
                    <button
                      key={b.id}
                      onClick={() => setSelections(prev => ({ ...prev, base: b.id }))}
                      className={cn(
                        "p-8 rounded-3xl border-2 flex flex-col items-center gap-6 transition-all duration-200",
                        selections.base === b.id 
                          ? "border-primary bg-primary/5 shadow-md scale-105" 
                          : "border-border bg-card hover:border-primary/50"
                      )}
                    >
                      <span className="text-6xl">{b.icon}</span>
                      <span className="text-2xl font-bold">{b.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 1: PROTEIN */}
            {step === 1 && (
              <div className="space-y-6">
                <h3 className="text-3xl font-serif mb-8">Choisissez votre protéine</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {CUSTOMIZATION_DATA.proteins.map(p => (
                    <button
                      key={p.id}
                      onClick={() => setSelections(prev => ({ ...prev, protein: p }))}
                      className={cn(
                        "p-6 rounded-3xl border-2 flex items-center gap-6 transition-all duration-200 text-left",
                        selections.protein?.id === p.id 
                          ? "border-primary bg-primary/5 shadow-md scale-[1.02]" 
                          : "border-border bg-card hover:border-primary/50"
                      )}
                    >
                      <div className="w-28 h-28 rounded-2xl flex-shrink-0 overflow-hidden bg-muted">
                        {p.image ? (
                          <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className={cn("w-full h-full", p.color)} />
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-2xl font-bold text-foreground">{p.name}</h4>
                        {p.price > 0 && <p className="text-lg text-primary font-semibold mt-1">+ €{p.price.toFixed(2)}</p>}
                      </div>
                      {selections.protein?.id === p.id && <Check className="w-8 h-8 text-primary" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 2: GARNISHES */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="flex justify-between items-end mb-8">
                  <h3 className="text-3xl font-serif">Vos crudités</h3>
                  <span className="text-muted-foreground text-lg">Décochez ce que vous ne souhaitez pas</span>
                </div>
                <div className="flex flex-wrap gap-4">
                  {CUSTOMIZATION_DATA.garnishes.map(g => {
                    const isSelected = selections.garnishes.includes(g);
                    return (
                      <button
                        key={g}
                        onClick={() => toggleGarnish(g)}
                        className={cn(
                          "px-6 py-4 rounded-full border-2 text-xl font-medium transition-all duration-200 flex items-center gap-3",
                          isSelected 
                            ? "bg-secondary text-secondary-foreground border-secondary shadow-sm" 
                            : "bg-card text-muted-foreground border-border hover:border-secondary/50"
                        )}
                      >
                        {isSelected ? <Check className="w-6 h-6" /> : <div className="w-6 h-6 rounded-full border border-current opacity-30" />}
                        {g}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 3: SAUCES */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="flex justify-between items-end mb-8">
                  <h3 className="text-3xl font-serif">Vos sauces</h3>
                  <span className="text-muted-foreground text-lg">Max 2 sauces ({selections.sauces.length}/2)</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {CUSTOMIZATION_DATA.sauces.map(s => {
                    const isSelected = selections.sauces.includes(s.id);
                    const isDisabled = !isSelected && selections.sauces.length >= 2;
                    return (
                      <button
                        key={s.id}
                        disabled={isDisabled}
                        onClick={() => toggleSauce(s.id)}
                        className={cn(
                          "rounded-3xl border-2 flex flex-col items-center text-center overflow-hidden transition-all duration-200",
                          isSelected 
                            ? "border-primary shadow-md scale-[1.02]" 
                            : isDisabled
                              ? "border-border opacity-50 cursor-not-allowed"
                              : "border-border bg-card hover:border-primary/50 text-foreground"
                        )}
                      >
                        {/* Sauce photo */}
                        <div className="w-full h-36 overflow-hidden relative bg-muted">
                          {s.image ? (
                            <img 
                              src={s.image} 
                              alt={s.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-accent/20" />
                          )}
                          {isSelected && (
                            <div className="absolute inset-0 bg-primary/30 flex items-center justify-center">
                              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg">
                                <Check className="w-7 h-7 text-white" />
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="p-4 w-full">
                          <h4 className="text-xl font-bold">{s.name}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="h-32 bg-card border-t border-border px-8 flex items-center justify-between shrink-0 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-20">
        <div className="flex flex-col">
          <span className="text-muted-foreground text-lg">Prix Total</span>
          <span className="text-4xl font-bold text-foreground">€{currentPrice.toFixed(2)}</span>
        </div>
        <Button 
          size="xl"
          onClick={handleNext}
          disabled={isNextDisabled()}
          className="w-64"
        >
          {step === STEPS.length - 1 ? 'Ajouter au Panier' : 'Suivant'}
        </Button>
      </footer>
    </div>
  );
}
