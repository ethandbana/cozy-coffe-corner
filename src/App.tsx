import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "@/hooks/use-auth";
import { ThemeProvider } from "@/hooks/use-theme";
import { ChatThemeProvider } from "@/contexts/ChatThemeContext";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { usePresence } from "@/hooks/use-presence";
import ForestLayout from "./pages/ForestLayout";
import Index from "./pages/Index";
import Explore from "./pages/Explore";
import Write from "./pages/Write";
import Messages from "./pages/Messages";
import Profile from "./pages/Profile";
import Auth from "./pages/Auth";
import BookReader from "./pages/BookReader";
import UserProfile from "./pages/UserProfile";
import Settings from "./pages/Settings";
import Notifications from "./pages/Notifications";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Component that uses presence hook
const AppContent = () => {
  usePresence();
  
  return (
    <BrowserRouter>
      <Routes>
        {/* Make ForestLayout the homepage */}
        <Route path="/" element={<ForestLayout />} />
        
        {/* Keep all original routes for existing features */}
        <Route path="/explore" element={<Explore />} />
        <Route path="/write" element={<Write />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/read/:bookId" element={<BookReader />} />
        <Route path="/user/:userId" element={<UserProfile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

// Main App with all providers
const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <ThemeProvider>
        <ChatThemeProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <AppContent />
          </TooltipProvider>
        </ChatThemeProvider>
      </ThemeProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
