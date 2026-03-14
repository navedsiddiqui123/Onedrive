import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Trash2, HelpCircle } from "lucide-react";
import StatusBar from "../components/shell/StatusBar";
import TopBar from "../components/shell/TopBar";
import PrivacyStatusCard from "../components/features/PrivacyStatusCard";
import PrivacyToggle from "../components/ui/PrivacyToggle";
import AIActivityRow from "../components/features/AIActivityRow";
import ActionSheet from "../components/ui/ActionSheet";
import { mockData } from "../data/mockData";

export default function PrivacyVaultScreen() {
  const { privacyToggles, albumPrivacy, activityLog } = mockData;
  const [toggleValues, setToggleValues] = useState(() => {
    const init = {};
    privacyToggles.forEach(t => { init[t.id] = t.defaultOn; });
    return init;
  });
  const [albumAI, setAlbumAI] = useState(() => {
    const init = {};
    albumPrivacy.forEach(a => { init[a.id] = a.aiOn; });
    return init;
  });
  const [albumSheet, setAlbumSheet] = useState(null);
  const [deleteSheet, setDeleteSheet] = useState(false);
  const [activitySheet, setActivitySheet] = useState(null);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", position: "relative" }}>
      <StatusBar />
      <TopBar showBack title="AI & Privacy" rightActions={["info"]} />

      <div style={{ flex: 1, overflowY: "auto" }}>
        {/* Privacy Status Card */}
        <div style={{ marginTop: 16 }}>
          <PrivacyStatusCard onViewLog={() => {}} />
        </div>

        {/* AI Feature Controls */}
        <div style={{ padding: "20px 16px 0" }}>
          <div style={{ fontSize: 17, fontWeight: 600, color: "#201F1E", marginBottom: 2 }}>
            What AI can do with your photos
          </div>
          <div style={{ fontSize: 13, color: "#A19F9D", marginBottom: 0 }}>
            All processing is on-device unless marked ☁
          </div>
        </div>
        <div style={{ padding: "0 16px" }}>
          {privacyToggles.map((toggle) => (
            <PrivacyToggle
              key={toggle.id}
              label={toggle.label}
              description={toggle.description}
              isCloud={toggle.isCloud}
              isPremium={toggle.isPremium}
              locked={toggle.locked}
              value={toggleValues[toggle.id]}
              onChange={(v) => setToggleValues(prev => ({ ...prev, [toggle.id]: v }))}
            />
          ))}
        </div>

        {/* Per-Album Privacy */}
        <div style={{ padding: "20px 16px 0" }}>
          <div style={{ fontSize: 17, fontWeight: 600, color: "#201F1E" }}>Per-album controls</div>
          <div style={{ fontSize: 13, color: "#A19F9D", marginBottom: 8 }}>
            Override AI settings for specific albums
          </div>
        </div>
        <div style={{ padding: "0 16px" }}>
          {albumPrivacy.map((album) => (
            <div
              key={album.id}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "14px 0",
                borderBottom: "1px solid #E1DFDD",
              }}
            >
              <span style={{ fontSize: 24 }}>{album.emoji}</span>
              <span style={{ fontSize: 15, color: "#201F1E", flex: 1, marginLeft: 10 }}>
                {album.name}
              </span>
              <motion.button
                onClick={() => setAlbumSheet(album.id)}
                style={{
                  border: "1px solid #E1DFDD",
                  borderRadius: 16,
                  padding: "6px 12px",
                  fontSize: 13,
                  background: albumAI[album.id] ? "#DFF6DD" : "#FAF9F8",
                  color: albumAI[album.id] ? "#107C10" : "#605E5C",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
                whileTap={{ scale: 0.95 }}
              >
                AI: {albumAI[album.id] ? "On" : "Off"} ▾
              </motion.button>
            </div>
          ))}
        </div>

        {/* AI Activity Log */}
        <div style={{ padding: "20px 16px 0" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 17, fontWeight: 600, color: "#201F1E" }}>Recent AI activity</span>
            <button
              style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13, color: "#A19F9D", background: "none", border: "none", cursor: "pointer" }}
            >
              <Download size={14} /> Export
            </button>
          </div>
        </div>
        <div style={{ padding: "0 16px" }}>
          {activityLog.map((entry, i) => (
            <AIActivityRow
              key={entry.id}
              entry={entry}
              index={i}
              onAction={() => setActivitySheet(entry)}
            />
          ))}
        </div>

        {/* Data Management */}
        <div style={{ padding: "20px 16px 0" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#A19F9D", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>
            Manage your data
          </div>
        </div>
        <div style={{ padding: "0 16px" }}>
          {[
            { icon: <Trash2 size={18} color="#EF4444" />, label: "Delete all AI metadata", color: "#EF4444", action: () => setDeleteSheet(true) },
            { icon: <Download size={18} color="#0078D4" />, label: "Download my AI activity", color: "#0078D4", action: () => {} },
            { icon: <HelpCircle size={18} color="#605E5C" />, label: "How Microsoft uses my photos", color: "#201F1E", action: () => {} },
          ].map((row) => (
            <button
              key={row.label}
              onClick={row.action}
              style={{
                width: "100%",
                height: 52,
                display: "flex",
                alignItems: "center",
                gap: 12,
                background: "transparent",
                border: "none",
                borderBottom: "1px solid #F3F2F1",
                cursor: "pointer",
                padding: 0,
              }}
            >
              {row.icon}
              <span style={{ fontSize: 15, color: row.color }}>{row.label}</span>
            </button>
          ))}
        </div>

        <div style={{ height: 100 }} />
      </div>

      {/* Per-album ActionSheet */}
      <ActionSheet
        isOpen={!!albumSheet}
        onClose={() => setAlbumSheet(null)}
        options={[
          { label: "AI on — all features", onPress: () => setAlbumAI(p => ({ ...p, [albumSheet]: true })) },
          { label: "AI off — no processing", onPress: () => setAlbumAI(p => ({ ...p, [albumSheet]: false })) },
          { label: "Exclude from Memories only", onPress: () => {} },
          { label: "Exclude specific people...", variant: "destructive", onPress: () => {} },
          { label: "Cancel", variant: "cancel", onPress: () => {} },
        ]}
      />

      {/* Delete confirm ActionSheet */}
      <ActionSheet
        isOpen={deleteSheet}
        onClose={() => setDeleteSheet(false)}
        title="Are you sure? This will remove all AI-generated captions, memories, and face groupings. This cannot be undone."
        options={[
          { label: "Cancel", variant: "cancel", onPress: () => {} },
          { label: "Delete", variant: "destructive", onPress: () => {} },
        ]}
      />

      {/* Activity log ActionSheet */}
      <ActionSheet
        isOpen={!!activitySheet}
        onClose={() => setActivitySheet(null)}
        title={activitySheet?.event}
        options={[
          { label: activitySheet?.action || "View", onPress: () => {} },
          { label: "Cancel", variant: "cancel", onPress: () => {} },
        ]}
      />
    </div>
  );
}
