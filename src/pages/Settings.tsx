import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Camera, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const allGenres = ["Fantasy", "Romance", "Sci-Fi", "Mystery", "Horror", "Poetry", "Non-Fiction", "Young Adult", "Thriller", "Drama", "History", "Biography"];

const Settings = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [displayName, setDisplayName] = useState("");
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [genres, setGenres] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const avatarRef = useRef<HTMLInputElement>(null);
  const bgRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!user) { navigate("/auth"); return; }
    const fetchProfile = async () => {
      const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
      if (data) {
        setProfile(data);
        setDisplayName(data.display_name || "");
        setUsername(data.username || "");
        setBio(data.bio || "");
        setGenres(data.favorite_genres || []);
      }
    };
    fetchProfile();
  }, [user]);

  const uploadImage = async (file: File, path: string) => {
    const ext = file.name.split(".").pop();
    const filePath = `${user!.id}/${path}_${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("uploads").upload(filePath, file, { upsert: true });
    if (error) throw error;
    const { data } = supabase.storage.from("uploads").getPublicUrl(filePath);
    return data.publicUrl;
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await uploadImage(file, "avatar");
      await supabase.from("profiles").update({ avatar_url: url }).eq("id", user!.id);
      setProfile((p: any) => ({ ...p, avatar_url: url }));
      toast.success("Avatar updated!");
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleBgUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await uploadImage(file, "background");
      await supabase.from("profiles").update({ background_image_url: url }).eq("id", user!.id);
      setProfile((p: any) => ({ ...p, background_image_url: url }));
      toast.success("Background updated!");
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const toggleGenre = (g: string) => {
    setGenres((prev) => prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]);
  };

  const saveProfile = async () => {
    if (!user) return;
    setSaving(true);
    try {
      const { error } = await supabase.from("profiles").update({
        display_name: displayName,
        username,
        bio,
        favorite_genres: genres,
        updated_at: new Date().toISOString(),
      }).eq("id", user.id);
      if (error) throw error;
      toast.success("Profile updated!");
      navigate("/profile");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!profile) return null;

  const initial = (displayName || username || "?").charAt(0).toUpperCase();

  return (
    <Layout>
      <div className="px-4 py-4 space-y-6">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-lg font-display font-semibold">Edit Profile</h2>
        </div>

        {/* Background image */}
        <div className="relative">
          <button
            onClick={() => bgRef.current?.click()}
            className="w-full h-32 rounded-xl bg-secondary border-2 border-dashed border-border flex items-center justify-center overflow-hidden hover:border-primary/50 transition-colors"
          >
            {profile.background_image_url ? (
              <img src={profile.background_image_url} alt="" className="w-full h-full object-cover" />
            ) : (
              <div className="flex flex-col items-center gap-1 text-muted-foreground">
                <Camera className="w-6 h-6" />
                <span className="text-xs font-body">Add Background</span>
              </div>
            )}
          </button>
          <input ref={bgRef} type="file" accept="image/*" className="hidden" onChange={handleBgUpload} />
        </div>

        {/* Avatar */}
        <div className="flex justify-center -mt-12 relative z-10">
          <button onClick={() => avatarRef.current?.click()} className="relative group">
            <div className="w-24 h-24 rounded-full gradient-primary p-0.5">
              {profile.avatar_url ? (
                <img src={profile.avatar_url} alt="" className="w-full h-full rounded-full object-cover" />
              ) : (
                <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                  <span className="text-3xl font-display font-bold gradient-text">{initial}</span>
                </div>
              )}
            </div>
            <div className="absolute inset-0 rounded-full bg-foreground/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="w-6 h-6 text-primary-foreground" />
            </div>
          </button>
          <input ref={avatarRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-body text-muted-foreground mb-1 block">Display Name</label>
            <Input value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="bg-secondary border-0 font-body" />
          </div>
          <div>
            <label className="text-xs font-body text-muted-foreground mb-1 block">Username</label>
            <Input value={username} onChange={(e) => setUsername(e.target.value)} className="bg-secondary border-0 font-body" />
          </div>
          <div>
            <label className="text-xs font-body text-muted-foreground mb-1 block">Bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="w-full rounded-md bg-secondary border-0 font-body text-sm p-3 resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Tell us about yourself..."
            />
          </div>
          <div>
            <label className="text-xs font-body text-muted-foreground mb-2 block">Favorite Genres</label>
            <div className="flex flex-wrap gap-2">
              {allGenres.map((g) => (
                <button
                  key={g}
                  onClick={() => toggleGenre(g)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-body font-medium transition-colors",
                    genres.includes(g) ? "gradient-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                  )}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>

        <Button onClick={saveProfile} disabled={saving} className="w-full gradient-primary border-0 text-primary-foreground font-body">
          {saving ? "Saving..." : "Save Profile"}
        </Button>
      </div>
    </Layout>
  );
};

export default Settings;
