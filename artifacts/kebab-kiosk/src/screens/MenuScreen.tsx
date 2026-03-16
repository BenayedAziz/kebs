import { useState } from 'react';
import { motion } from 'framer-motion';
import { useKiosk } from '@/context/KioskContext';
import { CATEGORIES, MENU_ITEMS, Product, CategoryId } from '@/data/menu';
import { ShoppingCart, ArrowLeft, Sandwich, UtensilsCrossed, GlassWater, Baby } from 'lucide-react';
import { Button, cn } from '@/components/ui/Button';

const IconMap: Record<string, any> = {
  Sandwich, UtensilsCrossed, GlassWater, Baby
};

export function MenuScreen() {
  const { setScreen, cartItemCount, cartTotal, setCurrentItemToCustomize, addToCart, consumptionMode } = useKiosk();
  const [activeCategory, setActiveCategory] = useState<CategoryId>('pitas');

  const filteredItems = MENU_ITEMS.filter(item => item.categoryId === activeCategory);

  const handleAddProduct = (product: Product) => {
    if (product.customizable) {
      setCurrentItemToCustomize(product);
      setScreen('customize');
    } else {
      addToCart(product);
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-background relative overflow-hidden">
      
      {/* Top Header */}
      <header className="h-24 bg-card border-b border-border px-8 flex items-center justify-between shrink-0 shadow-sm z-20">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setScreen('consumption')}
            className="w-12 h-12 rounded-full bg-muted flex items-center justify-center hover:bg-border transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <img 
            src={`${import.meta.env.BASE_URL}images/logo-kebs.png`}
            alt="KEB'S"
            className="h-12 w-auto"
          />
          <div className="px-4 py-1.5 bg-secondary/20 text-secondary rounded-full text-sm font-semibold border border-secondary/30">
            {consumptionMode === 'dine-in' ? '🍽 Sur Place' : '🛍 À Emporter'}
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Categories */}
        <aside className="w-64 lg:w-72 bg-card border-r border-border shrink-0 py-6 kiosk-scroll">
          <div className="flex flex-col gap-2 px-4">
            {CATEGORIES.map((cat) => {
              const Icon = IconMap[cat.icon];
              const isActive = activeCategory === cat.id;
              
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id as CategoryId)}
                  className={cn(
                    "flex items-center gap-4 px-6 py-5 rounded-2xl transition-all duration-200 text-left",
                    isActive 
                      ? "bg-primary text-primary-foreground shadow-md" 
                      : "hover:bg-muted text-foreground"
                  )}
                >
                  {Icon ? (
                    <Icon className={cn("w-7 h-7 shrink-0", isActive ? "text-primary-foreground" : "text-muted-foreground")} />
                  ) : (
                    <span className="w-7 h-7" />
                  )}
                  <span className="text-xl font-semibold">{cat.name}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Center Grid - Products */}
        <main className="flex-1 p-8 kiosk-scroll pb-40">
          <motion.div 
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredItems.map(item => (
              <div 
                key={item.id} 
                className="bg-card rounded-3xl border border-border overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col"
              >
                {/* Image Area */}
                <div className="h-48 w-full relative overflow-hidden">
                  {item.image ? (
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className={cn("w-full h-full bg-gradient-to-br", item.color)} />
                  )}
                  {item.badge && (
                    <div className="absolute top-3 left-3 border-2 border-primary text-primary px-3 py-1 font-serif font-bold uppercase tracking-widest text-xs bg-white/90 backdrop-blur-sm rounded-sm transform -rotate-2 shadow-sm">
                      {item.badge}
                    </div>
                  )}
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-serif font-bold text-foreground pr-2 leading-tight">{item.name}</h3>
                    <span className="text-xl font-bold text-primary shrink-0">€{item.price.toFixed(2)}</span>
                  </div>
                  <p className="text-muted-foreground mb-5 flex-1 text-base leading-snug">{item.description}</p>
                  
                  <Button 
                    onClick={() => handleAddProduct(item)}
                    className="w-full text-base"
                  >
                    {item.customizable ? '✦ Personnaliser' : '+ Ajouter'}
                  </Button>
                </div>
              </div>
            ))}
          </motion.div>
        </main>
      </div>

      {/* Floating Cart Button */}
      {cartItemCount > 0 && (
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="absolute bottom-8 right-8 z-50"
        >
          <Button 
            size="xl" 
            onClick={() => setScreen('cart')}
            className="rounded-full shadow-2xl pl-6 pr-8 gap-4"
          >
            <div className="relative">
              <ShoppingCart className="w-8 h-8" />
              <span className="absolute -top-3 -right-3 bg-white text-primary w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm border-2 border-primary">
                {cartItemCount}
              </span>
            </div>
            <div className="flex flex-col items-start text-left">
              <span className="text-sm font-normal opacity-90 leading-none">Voir ma commande</span>
              <span className="text-xl font-bold leading-none mt-1">€{cartTotal.toFixed(2)}</span>
            </div>
          </Button>
        </motion.div>
      )}
    </div>
  );
}
