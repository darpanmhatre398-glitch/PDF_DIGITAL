import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Magazine from "./pages/Magazine";
import NotFound from "./pages/NotFound";
import { useEffect } from 'react';
import { useMagazineStore } from '@/store/magazineStore';

const queryClient = new QueryClient();

const App = () => {
  const themeMode = useMagazineStore(state => state.themeMode);

  useEffect(() => {
    // Sync root document class for CSS variables (.dark and .sepia-mode)
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', themeMode === 'dark');
      document.documentElement.classList.toggle('sepia-mode', themeMode === 'sepia');
    }
  }, [themeMode]);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Magazine />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
