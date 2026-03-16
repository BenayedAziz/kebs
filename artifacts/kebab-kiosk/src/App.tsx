import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence } from "framer-motion";

// Context
import { KioskProvider, useKiosk } from "./context/KioskContext";

// Screens
import { AttractScreen } from "./screens/AttractScreen";
import { ConsumptionScreen } from "./screens/ConsumptionScreen";
import { MenuScreen } from "./screens/MenuScreen";
import { CustomizeScreen } from "./screens/CustomizeScreen";
import { CartScreen } from "./screens/CartScreen";
import { PaymentScreen } from "./screens/PaymentScreen";
import { ConfirmationScreen } from "./screens/ConfirmationScreen";

const queryClient = new QueryClient();

// Main screen router controlled by state (kiosk pattern)
function KioskApp() {
  const { screen } = useKiosk();

  return (
    <div className="w-full h-screen bg-black text-foreground overflow-hidden selection:bg-transparent">
      <AnimatePresence mode="wait">
        {screen === 'attract' && <AttractScreen key="attract" />}
        {screen === 'consumption' && <ConsumptionScreen key="consumption" />}
        {screen === 'menu' && <MenuScreen key="menu" />}
        {screen === 'customize' && <CustomizeScreen key="customize" />}
        {screen === 'cart' && <CartScreen key="cart" />}
        {screen === 'payment' && <PaymentScreen key="payment" />}
        {screen === 'confirmation' && <ConfirmationScreen key="confirmation" />}
      </AnimatePresence>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <KioskProvider>
          <KioskApp />
        </KioskProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
