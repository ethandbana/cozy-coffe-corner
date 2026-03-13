import Layout from "@/components/Layout";
import { Search, Send, ArrowLeft, Image, Paperclip, Camera, Smile } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef, useMemo } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import ChatThemeSelector from "@/components/ChatThemeSelector";
import { useChatTheme } from "@/contexts/ChatThemeContext";

interface Conversation {
  userId: string;
  displayName: string;
  avatarUrl: string | null;
  lastMessage: string;
  lastTime: string;
  unread: number;
  isOnline: boolean;
}

const Messages = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { getThemeVars } = useChatTheme();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [chatPartner, setChatPartner] = useState<any>(null);
  const [search, setSearch] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const mediaInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  // Per-chat theme CSS variables
  const chatVars = useMemo(() => {
    if (!activeChat) return {};
    return getThemeVars(activeChat);
  }, [activeChat, getThemeVars]);

  const hasChatTheme = Object.keys(chatVars).length > 0;

  useEffect(() => {
    if (!user) return;
    fetchConversations();
    const channel = supabase
      .channel("messages-realtime")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages" }, (payload) => {
        const msg = payload.new as any;
        if (msg.sender_id === user.id || msg.receiver_id === user.id) {
          if (activeChat && (msg.sender_id === activeChat || msg.receiver_id === activeChat)) {
            setMessages((prev) => [...prev, msg]);
          }
          fetchConversations();
        }
      })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [user, activeChat]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const fetchConversations = async () => {
    if (!user) return;
    const { data: sent } = await supabase.from("messages").select("*").eq("sender_id", user.id).order("created_at", { ascending: false });
    const { data: received } = await supabase.from("messages").select("*").eq("receiver_id", user.id).order("created_at", { ascending: false });
    const allMessages = [...(sent || []), ...(received || [])];
    const partnerIds = new Set<string>();
    allMessages.forEach((m) => {
      if (m.sender_id !== user.id) partnerIds.add(m.sender_id);
      if (m.receiver_id !== user.id) partnerIds.add(m.receiver_id);
    });
    if (partnerIds.size === 0) { setConversations([]); return; }
    const { data: profiles } = await supabase.from("profiles").select("*").in("id", Array.from(partnerIds));
    const profileMap = new Map((profiles || []).map((p) => [p.id, p]));
    const convos: Conversation[] = [];
    partnerIds.forEach((pid) => {
      const partnerMsgs = allMessages.filter((m) => m.sender_id === pid || m.receiver_id === pid).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      const last = partnerMsgs[0];
      const profile = profileMap.get(pid);
      const unread = partnerMsgs.filter((m) => m.sender_id === pid && !m.is_read).length;
      convos.push({
        userId: pid,
        displayName: profile?.display_name || profile?.username || "User",
        avatarUrl: profile?.avatar_url,
        lastMessage: last?.media_url ? "📎 Media" : last?.content || "",
        lastTime: last?.created_at || "",
        unread,
        isOnline: profile?.is_online || false,
      });
    });
    convos.sort((a, b) => new Date(b.lastTime).getTime() - new Date(a.lastTime).getTime());
    setConversations(convos);
  };

  const openChat = async (partnerId: string) => {
    setActiveChat(partnerId);
    const { data: profile } = await supabase.from("profiles").select("*").eq("id", partnerId).single();
    setChatPartner(profile);
    const { data } = await supabase.from("messages").select("*")
      .or(`and(sender_id.eq.${user!.id},receiver_id.eq.${partnerId}),and(sender_id.eq.${partnerId},receiver_id.eq.${user!.id})`)
      .order("created_at", { ascending: true });
    setMessages(data || []);
    await supabase.from("messages").update({ is_read: true }).eq("sender_id", partnerId).eq("receiver_id", user!.id).eq("is_read", false);
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !activeChat || !user) return;
    const { error } = await supabase.from("messages").insert({ sender_id: user.id, receiver_id: activeChat, content: newMessage.trim() });
    if (error) { toast.error("Failed to send"); return; }
    setNewMessage("");
  };

  const sendMedia = async (file: File) => {
    if (!activeChat || !user) return;
    try {
      const ext = file.name.split(".").pop();
      const filePath = `${user.id}/chat_${Date.now()}.${ext}`;
      const { error: uploadErr } = await supabase.storage.from("uploads").upload(filePath, file);
      if (uploadErr) throw uploadErr;
      const { data: urlData } = supabase.storage.from("uploads").getPublicUrl(filePath);
      const mediaType = file.type.startsWith("image/") ? "image" : file.type.startsWith("video/") ? "video" : "file";
      const { error } = await supabase.from("messages").insert({
        sender_id: user.id, receiver_id: activeChat,
        content: mediaType === "image" ? "📷 Photo" : mediaType === "video" ? "🎥 Video" : `📎 ${file.name}`,
        media_url: urlData.publicUrl, media_type: mediaType,
      });
      if (error) throw error;
      toast.success("Sent!");
    } catch (err: any) { toast.error(err.message); }
  };

  const formatTime = (dateStr: string) => {
    const d = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    if (diff < 60000) return "now";
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h`;
    return `${Math.floor(diff / 86400000)}d`;
  };

  if (!user) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <p className="text-muted-foreground font-body">Sign in to view messages</p>
          <Button onClick={() => navigate("/auth")} className="gradient-primary border-0 text-primary-foreground font-body">Sign In</Button>
        </div>
      </Layout>
    );
  }

  if (activeChat && chatPartner) {
    const initial = (chatPartner.display_name || chatPartner.username || "?").charAt(0).toUpperCase();

    // Build inline style from chat theme vars
    const chatStyle: React.CSSProperties = {};
    if (hasChatTheme) {
      Object.entries(chatVars).forEach(([key, value]) => {
        (chatStyle as any)[key] = value;
      });
    }

    const bgStyle = hasChatTheme ? { backgroundColor: `hsl(${chatVars["--chat-bg"]})` } : {};
    const headerBorderColor = hasChatTheme ? { borderColor: `hsl(${chatVars["--chat-border"]})` } : {};
    const textColor = hasChatTheme ? { color: `hsl(${chatVars["--chat-text"]})` } : {};
    const mutedColor = hasChatTheme ? { color: `hsl(${chatVars["--chat-muted"]})` } : {};

    const getSentBubbleStyle = (): React.CSSProperties => {
      if (!hasChatTheme) return {};
      const val = chatVars["--chat-bubble-sent"];
      if (val.startsWith("linear-gradient") || val.startsWith("none")) {
        return val === "none" ? {} : { background: val, color: "white" };
      }
      return { backgroundColor: `hsl(${val})`, color: "white" };
    };

    const getRecvBubbleStyle = (): React.CSSProperties => {
      if (!hasChatTheme) return {};
      return {
        backgroundColor: `hsl(${chatVars["--chat-bubble-recv"]})`,
        color: `hsl(${chatVars["--chat-text"]})`,
      };
    };

    return (
      <Layout>
        <div className="flex flex-col h-[calc(100vh-var(--nav-height)-var(--bottom-nav-height))]" style={bgStyle}>
          {/* Chat header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-border" style={{ ...headerBorderColor, ...bgStyle }}>
            <button onClick={() => setActiveChat(null)} className="text-muted-foreground hover:text-foreground" style={mutedColor}>
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="relative">
              {chatPartner.avatar_url ? (
                <img src={chatPartner.avatar_url} alt="" className="w-9 h-9 rounded-full object-cover" />
              ) : (
                <div className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-primary-foreground">{initial}</div>
              )}
              {chatPartner.is_online && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-500 border-2 border-background" />}
            </div>
            <div className="flex-1" style={textColor}>
              <p className="text-sm font-semibold font-body">{chatPartner.display_name || chatPartner.username}</p>
              <p className="text-[10px] font-body" style={mutedColor}>{chatPartner.is_online ? "Online" : "Offline"}</p>
            </div>
            <ChatThemeSelector chatId={activeChat} />
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => {
              const isSent = msg.sender_id === user.id;
              return (
                <div key={msg.id} className={cn("flex", isSent ? "justify-end" : "justify-start")}>
                  <div
                    className={cn(
                      "max-w-[75%] rounded-2xl text-sm font-body overflow-hidden",
                      !hasChatTheme && (isSent ? "gradient-primary text-primary-foreground rounded-br-md" : "bg-secondary text-secondary-foreground rounded-bl-md"),
                      hasChatTheme && (isSent ? "rounded-br-md" : "rounded-bl-md")
                    )}
                    style={isSent ? getSentBubbleStyle() : getRecvBubbleStyle()}
                  >
                    {msg.media_url && msg.media_type === "image" && (
                      <img src={msg.media_url} alt="" className="w-full max-w-[280px] rounded-t-2xl object-cover cursor-pointer" onClick={() => window.open(msg.media_url, "_blank")} />
                    )}
                    {msg.media_url && msg.media_type === "video" && (
                      <video src={msg.media_url} controls className="w-full max-w-[280px] rounded-t-2xl" />
                    )}
                    {msg.media_url && msg.media_type === "file" && (
                      <a href={msg.media_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 hover:underline">
                        <Paperclip className="w-4 h-4" /> Download file
                      </a>
                    )}
                    <div className="px-4 py-2.5">
                      <p>{msg.content}</p>
                      <p className={cn("text-[9px] mt-1 opacity-70", !hasChatTheme && (isSent ? "text-primary-foreground" : "text-muted-foreground"))}>
                        {new Date(msg.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Input with media options */}
          <div className="p-3 border-t border-border" style={{ ...headerBorderColor, ...bgStyle }}>
            <div className="flex gap-1 mb-2">
              <Button variant="ghost" size="icon" className="rounded-full h-8 w-8" onClick={() => mediaInputRef.current?.click()}>
                <Image className="w-4 h-4" style={mutedColor} />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full h-8 w-8" onClick={() => fileInputRef.current?.click()}>
                <Paperclip className="w-4 h-4" style={mutedColor} />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full h-8 w-8" onClick={() => cameraInputRef.current?.click()}>
                <Camera className="w-4 h-4" style={mutedColor} />
              </Button>
            </div>
            <div className="flex gap-2">
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Type a message..."
                className="bg-secondary border-0 font-body"
                style={hasChatTheme ? { backgroundColor: `hsl(${chatVars["--chat-bubble-recv"]})`, color: `hsl(${chatVars["--chat-text"]})` } : {}}
              />
              <Button onClick={sendMessage} size="icon" className="gradient-primary border-0 text-primary-foreground shrink-0">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <input ref={mediaInputRef} type="file" accept="image/*,video/*" className="hidden" onChange={(e) => e.target.files?.[0] && sendMedia(e.target.files[0])} />
          <input ref={fileInputRef} type="file" className="hidden" onChange={(e) => e.target.files?.[0] && sendMedia(e.target.files[0])} />
          <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => e.target.files?.[0] && sendMedia(e.target.files[0])} />
        </div>
      </Layout>
    );
  }

  const filtered = conversations.filter((c) => c.displayName.toLowerCase().includes(search.toLowerCase()));

  return (
    <Layout>
      <div className="px-4 py-4 space-y-4">
        <h2 className="text-xl font-display font-semibold">Messages</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search conversations..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 bg-secondary border-0 font-body" />
        </div>
        <div className="space-y-1">
          {filtered.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <p className="text-muted-foreground font-body text-sm">No conversations yet</p>
              <p className="text-xs text-muted-foreground font-body">Find writers on the Explore page to start chatting</p>
              <Button variant="outline" onClick={() => navigate("/explore")} className="font-body text-sm">Find Writers</Button>
            </div>
          ) : (
            filtered.map((c) => {
              const initial = c.displayName.charAt(0).toUpperCase();
              return (
                <button key={c.userId} onClick={() => openChat(c.userId)} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-colors text-left">
                  <div className="relative shrink-0">
                    {c.avatarUrl ? (
                      <img src={c.avatarUrl} alt={c.displayName} className="w-12 h-12 rounded-full object-cover" />
                    ) : (
                      <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-primary-foreground">{initial}</div>
                    )}
                    {c.isOnline && <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-background" />}
                    {c.unread > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full gradient-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center">{c.unread}</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold font-body">{c.displayName}</span>
                      <span className="text-xs text-muted-foreground font-body">{formatTime(c.lastTime)}</span>
                    </div>
                    <p className="text-sm text-muted-foreground font-body truncate">{c.lastMessage}</p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Messages;
