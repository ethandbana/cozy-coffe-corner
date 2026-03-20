import { BrowserRouter, Routes, Route } from "react-router-dom";
<<<<<<< Updated upstream
import { AuthProvider } from "@/hooks/use-auth";
import { ThemeProvider } from "@/hooks/use-theme";
import { ChatThemeProvider } from "@/contexts/ChatThemeContext";
import { usePresence } from "@/hooks/use-presence";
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
=======
import ForestLayout from "./pages/ForestLayout";
>>>>>>> Stashed changes

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
<<<<<<< Updated upstream
        <Route path="/" element={<Index />} />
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
=======
        <Route path="/" element={<ForestLayout />} />
        <Route path="/forest" element={<ForestLayout />} />
>>>>>>> Stashed changes
      </Routes>
    </BrowserRouter>
  );
};

<<<<<<< Updated upstream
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
=======
export default App;
>>>>>>> Stashed changes
