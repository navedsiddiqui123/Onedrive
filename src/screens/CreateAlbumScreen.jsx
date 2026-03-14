import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Image, X } from "lucide-react";
import StatusBar from "../components/shell/StatusBar";
import TopBar from "../components/shell/TopBar";
import PrivacyToggle from "../components/ui/PrivacyToggle";
import Toast from "../components/ui/Toast";
import { useNav } from "../context/NavigationContext";
import { SCREENS, img } from "../constants/design";

export default function CreateAlbumScreen() {
  const { navigate } = useNav();
  const [albumName, setAlbumName] = useState("Family Vacation 2026");
  const [toggles, setToggles] = useState({ anyoneLink: true, clustering: true, dedup: true });
  const [privacy, setPrivacy] = useState("link");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(false);

  const handleCreate = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setToast(true);
      setTimeout(() => navigate(SCREENS.SHARED), 1000);
    }, 800);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", position: "relative" }}>
      <StatusBar />
      <TopBar showBack title="New Collaborative Album" />

      <Toast
        message="Album created! Link copied to clipboard"
        type="success"
        visible={toast}
        onDismiss={() => setToast(false)}
      />

      <div style={{ flex: 1, overflowY: "auto", padding: "0 16px" }}>
        {/* Album name */}
        <div style={{ marginTop: 16 }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: "#201F1E", display: "block", marginBottom: 6 }}>
            Album name
          </label>
          <input
            value={albumName}
            onChange={(e) => setAlbumName(e.target.value)}
            style={{
              width: "100%",
              height: 44,
              border: "1px solid #E1DFDD",
              borderRadius: 10,
              padding: "0 14px",
              fontSize: 16,
              color: "#201F1E",
              outline: "none",
            }}
            onFocus={(e) => {
              e.target.style.border = "1px solid #0078D4";
              e.target.style.boxShadow = "0 0 0 3px rgba(0,120,212,0.15)";
            }}
            onBlur={(e) => {
              e.target.style.border = "1px solid #E1DFDD";
              e.target.style.boxShadow = "none";
            }}
          />
        </div>

        {/* Cover photo */}
        <div style={{ marginTop: 16 }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: "#201F1E", display: "block", marginBottom: 6 }}>
            Cover photo
          </label>
          <button
            style={{
              width: "100%",
              height: 80,
              border: "1px dashed #C8C6C4",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              background: "transparent",
              cursor: "pointer",
              color: "#0078D4",
              fontSize: 14,
            }}
          >
            <Image size={20} color="#0078D4" /> + Pick from library
          </button>
        </div>

        {/* Contributor settings */}
        <div style={{ marginTop: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#A19F9D", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>
            Contributor settings
          </div>
          <PrivacyToggle
            label="Anyone with link can add photos"
            description="No Microsoft account required"
            value={toggles.anyoneLink}
            onChange={(v) => setToggles(t => ({ ...t, anyoneLink: v }))}
          />
          <PrivacyToggle
            label="AI auto-clustering"
            description="AI groups photos from the same event across contributors"
            value={toggles.clustering}
            onChange={(v) => setToggles(t => ({ ...t, clustering: v }))}
          />
          <PrivacyToggle
            label="Smart deduplication"
            description="AI selects the best shot when multiple people photograph the same moment"
            value={toggles.dedup}
            onChange={(v) => setToggles(t => ({ ...t, dedup: v }))}
          />
        </div>

        {/* Privacy */}
        <div style={{ marginTop: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#A19F9D", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>
            Who can view
          </div>
          {[
            { id: "private", icon: "🔒", label: "Private", desc: "Only contributors can view" },
            { id: "link",    icon: "🔗", label: "Anyone with the link", desc: "Default" },
            { id: "org",     icon: "🏢", label: "Anyone in my org", desc: "" },
          ].map((opt) => (
            <button
              key={opt.id}
              onClick={() => setPrivacy(opt.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                width: "100%",
                padding: "10px 0",
                background: "transparent",
                border: "none",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  border: privacy === opt.id ? "none" : "2px solid #C8C6C4",
                  background: privacy === opt.id ? "#0078D4" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {privacy === opt.id && (
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: "white" }} />
                )}
              </div>
              <span style={{ fontSize: 15, color: "#201F1E" }}>
                {opt.icon} {opt.label}
                {opt.desc && (
                  <span style={{ color: "#605E5C", fontSize: 13 }}> — {opt.desc}</span>
                )}
              </span>
            </button>
          ))}
        </div>

        {/* Invite people */}
        <div style={{ marginTop: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#A19F9D", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>
            Invite people
          </div>
          <input
            placeholder="+ Add by name or email"
            style={{
              width: "100%",
              height: 44,
              border: "1px solid #E1DFDD",
              borderRadius: 10,
              padding: "0 14px",
              fontSize: 16,
              color: "#201F1E",
              outline: "none",
            }}
          />
          <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              { name: "Sarah Chen", email: "sarah@example.com", seed: "person10" },
              { name: "Jun Park", email: "jun@example.com", seed: "person11" },
            ].map((inv) => (
              <div
                key={inv.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  border: "1px solid #E1DFDD",
                  borderRadius: 20,
                  padding: "8px 12px",
                }}
              >
                <img
                  src={img(inv.seed, 56, 56)}
                  alt={inv.name}
                  style={{ width: 28, height: 28, borderRadius: "50%", objectFit: "cover" }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, color: "#201F1E", fontWeight: 500 }}>{inv.name}</div>
                  <div style={{ fontSize: 12, color: "#A19F9D" }}>{inv.email}</div>
                </div>
                <button style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}>
                  <X size={16} color="#A19F9D" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Create button */}
        <motion.button
          onClick={handleCreate}
          disabled={loading}
          style={{
            width: "100%",
            height: 52,
            borderRadius: 12,
            background: "#0078D4",
            color: "white",
            fontSize: 16,
            fontWeight: 600,
            border: "none",
            cursor: loading ? "default" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "24px 0",
          }}
          whileTap={{ scale: 0.98 }}
        >
          {loading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
              style={{
                width: 20,
                height: 20,
                borderRadius: "50%",
                border: "2px solid rgba(255,255,255,0.3)",
                borderTop: "2px solid white",
              }}
            />
          ) : (
            "Create Album →"
          )}
        </motion.button>
      </div>
    </div>
  );
}
