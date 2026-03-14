import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Search } from "lucide-react";
import StatusBar from "../components/shell/StatusBar";
import TopBar from "../components/shell/TopBar";
import PhotoThumb from "../components/ui/PhotoThumb";
import ActionSheet from "../components/ui/ActionSheet";
import { useNav } from "../context/NavigationContext";
import { SCREENS } from "../constants/design";

const TABS = ["Gallery", "Albums", "People", "Favorites"];

const CHIPS = [
  { emoji: "🌸", label: "Cherry blossoms" },
  { emoji: "✈️", label: "Travel" },
  { emoji: "👶", label: "Jun" },
  { emoji: "🎂", label: "Birthdays" },
  { emoji: "🏠", label: "Home" },
];

export default function PhotosScreen() {
  const [activeTab, setActiveTab] = useState("Gallery");
  const [fabSheet, setFabSheet] = useState(false);

  const march = [70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81];
  const feb = [82, 83, 84, 85, 86, 87];

  const badgeMap = { 70: ["✨"], 72: ["👥"], 75: ["🔒"] };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", position: "relative" }}>
      <StatusBar />
      <TopBar title="Photos" rightActions={["search", "more"]} />

      {/* Sub-tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid #E1DFDD", flexShrink: 0 }}>
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              flex: 1,
              height: 40,
              fontSize: 15,
              fontWeight: activeTab === tab ? 600 : 400,
              color: activeTab === tab ? "#0078D4" : "#605E5C",
              background: "transparent",
              border: "none",
              borderBottom: activeTab === tab ? "2px solid #0078D4" : "2px solid transparent",
              cursor: "pointer",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Search bar */}
      <div style={{ flexShrink: 0 }}>
        <div
          style={{
            margin: "8px 16px",
            background: "#F3F2F1",
            borderRadius: 10,
            height: 36,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "0 12px",
          }}
        >
          <Search size={16} color="#A19F9D" />
          <span style={{ fontSize: 15, color: "#A19F9D" }}>Search your photos...</span>
        </div>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", padding: "0 16px 8px" }}>
          {CHIPS.map((chip) => (
            <button
              key={chip.label}
              style={{
                background: "#EFF6FC",
                color: "#0078D4",
                borderRadius: 16,
                padding: "6px 14px",
                fontSize: 13,
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {chip.emoji} {chip.label}
            </button>
          ))}
        </div>
      </div>

      {/* Photo grid */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        {/* March 2026 */}
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: "#605E5C",
            padding: "12px 16px 4px",
          }}
        >
          March 2026 · 47 photos
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
          {march.map((seed) => (
            <PhotoThumb key={seed} seed={seed} badges={badgeMap[seed] || []} />
          ))}
        </div>

        {/* February 2026 */}
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: "#605E5C",
            padding: "12px 16px 4px",
          }}
        >
          February 2026 · 83 photos
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
          {feb.map((seed) => (
            <PhotoThumb key={seed} seed={seed} />
          ))}
        </div>

        <div style={{ height: 120 }} />
      </div>

      {/* Copilot FAB */}
      <motion.button
        onClick={() => setFabSheet(true)}
        style={{
          position: "absolute",
          bottom: 100,
          right: 16,
          width: 56,
          height: 56,
          borderRadius: 28,
          background: "linear-gradient(135deg, #0078D4, #7719AA)",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 20,
        }}
        animate={{
          boxShadow: [
            "0 4px 16px rgba(0,120,212,0.4)",
            "0 4px 24px rgba(0,120,212,0.7)",
            "0 4px 16px rgba(0,120,212,0.4)",
          ],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        whileTap={{ scale: 0.92 }}
      >
        <Sparkles size={22} color="white" />
      </motion.button>

      {/* Copilot Search Sheet */}
      <ActionSheet
        isOpen={fabSheet}
        onClose={() => setFabSheet(false)}
        title="✨ Ask Copilot about your photos"
        inputContent={
          <div>
            <div
              style={{
                border: "1px solid #E1DFDD",
                borderRadius: 10,
                height: 44,
                display: "flex",
                alignItems: "center",
                padding: "0 14px",
                color: "#A19F9D",
                fontSize: 15,
                marginBottom: 10,
              }}
            >
              Find photos of...
            </div>
            <div style={{ display: "flex", gap: 8, overflowX: "auto" }}>
              {["Beach trips", "Birthday parties", "Italy 2023", "Sunsets"].map((chip) => (
                <button
                  key={chip}
                  style={{
                    background: "#EFF6FC",
                    color: "#0078D4",
                    borderRadius: 16,
                    padding: "6px 14px",
                    fontSize: 13,
                    fontWeight: 600,
                    border: "none",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}
                >
                  {chip}
                </button>
              ))}
            </div>
            <button
              style={{
                width: "100%",
                height: 44,
                borderRadius: 10,
                background: "#0078D4",
                color: "white",
                fontSize: 15,
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
                marginTop: 12,
              }}
            >
              Search →
            </button>
          </div>
        }
        options={[]}
      />
    </div>
  );
}
