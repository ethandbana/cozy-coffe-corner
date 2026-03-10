import { Plus, Circle } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";

const StoryBar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [onlineUsers, setOnlineUsers] = useState<any[]>([]);

  useEffect(() => {
    const fetchOnline = async () => {
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("is_online", true)
        .limit(10);
      if (data) setOnlineUsers(data.filter((u) => u.id !== user?.id));
    };
    fetchOnline();
    const interval = setInterval(fetchOnline, 30000);
    return () => clearInterval(interval);
  }, [user]);

  return (
    <div className="flex gap-4 px-4 py-4 overflow-x-auto scrollbar-hide">
      {user && (
        <button onClick={() => navigate("/write")} className="flex flex-col items-center gap-1.5 shrink-0">
          <div className="w-16 h-16 rounded-full flex items-center justify-center border-2 border-dashed border-muted-foreground/40 bg-muted">
            <Plus className="w-5 h-5 text-muted-foreground" />
          </div>
          <span className="text-[11px] font-body text-muted-foreground truncate w-16 text-center">Write</span>
        </button>
      )}
      {onlineUsers.map((u) => {
        const initial = (u.display_name || u.username || "?").charAt(0).toUpperCase();
        return (
          <button key={u.id} onClick={() => navigate(`/user/${u.id}`)} className="flex flex-col items-center gap-1.5 shrink-0">
            <div className="w-16 h-16 rounded-full p-0.5 gradient-primary relative">
              {u.avatar_url ? (
                <img src={u.avatar_url} alt="" className="w-full h-full rounded-full object-cover border-2 border-background" />
              ) : (
                <div className="w-full h-full rounded-full bg-card flex items-center justify-center border-2 border-background">
                  <span className="text-lg font-display font-bold gradient-text">{initial}</span>
                </div>
              )}
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-background" />
            </div>
            <span className="text-[11px] font-body text-muted-foreground truncate w-16 text-center">
              {u.display_name || u.username || "User"}
            </span>
          </button>
        );
      })}
      {onlineUsers.length === 0 && !user && (
        <div className="flex items-center justify-center w-full py-2">
          <p className="text-xs text-muted-foreground font-body">Sign in to connect with writers</p>
        </div>
      )}
    </div>
  );
};

export default StoryBar;
