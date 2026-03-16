import { motion } from 'framer-motion';
import { useKiosk } from '@/context/KioskContext';
import { ArrowLeft, Trash2, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function CartScreen() {
  const { setScreen, cart, cartTotal, updateQuantity, removeFromCart, consumptionMode } = useKiosk();

  if (cart.length === 0) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-background">
        <h2 className="text-4xl font-serif mb-6">Votre panier est vide</h2>
        <Button size="lg" onClick={() => setScreen('menu')}>Découvrir la carte</Button>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col bg-background">
      <header className="h-24 bg-card border-b border-border px-8 flex items-center gap-6 shrink-0 shadow-sm z-10">
        <button 
          onClick={() => setScreen('menu')}
          className="w-12 h-12 rounded-full bg-muted flex items-center justify-center hover:bg-border transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-3xl font-serif font-bold">Votre Commande</h1>
      </header>

      <main className="flex-1 overflow-y-auto p-8 kiosk-scroll">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex justify-between items-end mb-4 border-b border-border pb-4">
            <span className="text-lg font-semibold text-muted-foreground uppercase tracking-wider">Articles</span>
            <span className="text-lg font-semibold text-primary">{consumptionMode === 'dine-in' ? 'Sur Place' : 'À Emporter'}</span>
          </div>

          <div className="space-y-4">
            {cart.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-card rounded-3xl p-6 border border-border shadow-sm flex items-start gap-6"
              >
                <div className={`w-24 h-24 rounded-2xl shrink-0 overflow-hidden bg-gradient-to-br ${item.product.color}`} />
                
                <div className="flex-1 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="text-2xl font-bold font-serif">{item.product.name}</h3>
                      <span className="text-xl font-semibold">€{item.itemTotal.toFixed(2)}</span>
                    </div>
                    
                    {item.customizations && (
                      <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                        {item.customizations.base && <span className="font-semibold">{item.customizations.base}</span>}
                        {item.customizations.protein && <span> • {item.customizations.protein.name}</span>}
                        {item.customizations.garnishes.length > 0 && <span> • Sans {8 - item.customizations.garnishes.length} crudités</span>}
                        {item.customizations.sauces.length > 0 && <span> • {item.customizations.sauces.join(', ')}</span>}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-6 mt-6">
                    <div className="flex items-center bg-muted rounded-full p-1">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-background text-foreground transition-colors"
                      >
                        <Minus className="w-5 h-5" />
                      </button>
                      <span className="w-8 text-center font-bold text-lg">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-10 h-10 rounded-full bg-background shadow-sm flex items-center justify-center text-foreground"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors flex items-center gap-2 p-2"
                    >
                      <Trash2 className="w-5 h-5" />
                      <span className="font-medium">Supprimer</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Suggestion Section */}
          <div className="mt-12 bg-secondary/10 border border-secondary/20 rounded-3xl p-8">
            <h3 className="text-2xl font-serif mb-2 text-secondary-foreground/90">Envie d'un petit plus ?</h3>
            <p className="text-muted-foreground mb-6">Complétez votre repas avec nos accompagnements et boissons.</p>
            <Button variant="outline" onClick={() => setScreen('menu')} className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground">
              Continuer mes achats
            </Button>
          </div>
        </div>
      </main>

      <footer className="h-40 bg-card border-t border-border px-8 flex items-center justify-between shrink-0 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-20">
        <div className="w-full max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-muted-foreground text-xl mb-1">Total à régler</span>
            <span className="text-5xl font-bold text-primary">€{cartTotal.toFixed(2)}</span>
            <span className="text-sm text-muted-foreground mt-1">Taxes incluses</span>
          </div>
          <Button 
            size="xl"
            onClick={() => setScreen('payment')}
            className="w-80 text-xl"
          >
            Payer la Commande
          </Button>
        </div>
      </footer>
    </div>
  );
}
