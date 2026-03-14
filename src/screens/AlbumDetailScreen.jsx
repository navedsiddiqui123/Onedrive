import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, Link } from "lucide-react";
import StatusBar from "../components/shell/StatusBar";
import TopBar from "../components/shell/TopBar";
import ActionSheet from "../components/ui/ActionSheet";
import Toast from "../components/ui/Toast";
import PhotoThumb from "../components/ui/PhotoThumb";
import { useNav } from "../context/NavigationContext";
import { img } from "../constants/design";
import { mockData } from "../data/mockData";

export default function AlbumDetailScreen() {
  const { params } = useNav();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [toast, setToast] = useState(false);

  const album = mockData.sharedAlbums.find(a => a.id === params.albumId) || mockData.sharedAlbums[0];

  const ceremonyPhotos = [50, 51, 52, 53, 54, 55];
  const receptionPhotos = [56, 57, 58, 59, 60, 61];
  const brunchPhotos = [62, 63, 64];

  const handleCopyLink = () => {
    setToast(true);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", position: "relative" }}>
      <StatusBar />
      <TopBar
        showBack
        title={album.title}
        rightActions={["more"]}
      />

      <Toast
        message="Link copied! Anyone can add photos"
        type="success"
        visible={toast}
        onDismiss={() => setToast(false)}
      />

      <div style={{ flex: 1, overflowY: "auto" }}>
        {/* Album Banner */}
        <div style={{ height: 180, position: "relative", flexShrink: 0 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", height: "100%" }}>
            {album.collageSeeds.map((seed, i) => (
              <img
                key={i}
                src={img(seed, 200, 100)}
                alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ))}
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to bottom, rgba(0,0,0,0) 50%, rgba(0,0,0,0.6) 100%)",
            }}
          />
          <div style={{ position: "absolute", bottom: 12, left: 16 }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: "white" }}>
              {album.emoji} {album.title}
            </div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)" }}>
              {album.photoCount} photos · {album.date}
            </div>
          </div>
        </div>

        {/* Contributors row */}
        <div
          style={{
            padding: "14px 16px",
            background: "white",
            borderBottom: "1px solid #E1DFDD",
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 600, color: "#A19F9D", marginBottom: 8 }}>
            Contributors
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: -8, overflowX: "auto" }}>
            {album.contributors.map((c, i) => (
              <motion.img
                key={i}
                src={img(c.seed, 80, 80)}
                alt={c.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid white",
                  marginLeft: i > 0 ? -8 : 0,
                }}
              />
            ))}
            {album.extraContributors > 0 && (
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "#EFF6FC",
                  border: "2px solid white",
                  marginLeft: -8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 13,
                  color: "#0078D4",
                  fontWeight: 600,
                }}
              >
                +{album.extraContributors}
              </div>
            )}
            <button
              style={{
                marginLeft: 8,
                border: "1px dashed #C8C6C4",
                borderRadius: 20,
                padding: "4px 12px",
                fontSize: 13,
                color: "#605E5C",
                background: "transparent",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              + Add contributor
            </button>
          </div>
        </div>

        {/* AI Dedup Banner */}
        {album.aiDuplicates > 0 && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              margin: "12px 16px",
              background: "#FFF4CE",
              border: "1px solid rgba(216,59,1,0.4)",
              borderRadius: 12,
              padding: "12px 14px",
              borderLeft: "3px solid #D83B01",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Zap size={16} color="#D83B01" />
              <span style={{ fontSize: 14, fontWeight: 600, color: "#201F1E" }}>
                AI found {album.aiDuplicates} duplicate shots
              </span>
            </div>
            <div style={{ fontSize: 13, color: "#605E5C", fontStyle: "italic", marginTop: 4 }}>
              "5 people photographed the first dance."
            </div>
            <button
              style={{
                fontSize: 13,
                color: "#0078D4",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
                marginTop: 6,
              }}
            >
              Review best shots →
            </button>
          </motion.div>
        )}

        {/* Photo sections */}
        {[
          { label: "June 14, 2025 — Ceremony", count: 312, seeds: ceremonyPhotos, aiBadge: [50, 52] },
          { label: "June 14, 2025 — Reception", count: 284, seeds: receptionPhotos, aiBadge: [] },
          { label: "June 15, 2025 — Brunch", count: 251, seeds: brunchPhotos, aiBadge: [], loadMore: true },
        ].map((section) => (
          <div key={section.label}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "#605E5C",
                padding: "12px 16px 6px",
              }}
            >
              {section.label} · {section.count} photos
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
              {section.seeds.map((seed) => (
                <PhotoThumb
                  key={seed}
                  seed={seed}
                  badges={section.aiBadge?.includes(seed) ? ["⭐"] : []}
                />
              ))}
            </div>
            {section.loadMore && (
              <div style={{ display: "flex", justifyContent: "center", padding: "12px 0" }}>
                <button
                  style={{
                    border: "1px solid #E1DFDD",
                    borderRadius: 20,
                    height: 36,
                    padding: "0 20px",
                    fontSize: 14,
                    color: "#201F1E",
                    background: "white",
                    cursor: "pointer",
                  }}
                >
                  Load more
                </button>
              </div>
            )}
          </div>
        ))}

        <div style={{ height: 150 }} />
      </div>

      {/* Pinned bottom action bar */}
      <div
        style={{
          position: "sticky",
          bottom: 83,
          left: 0,
          right: 0,
          background: "white",
          borderTop: "1px solid #E1DFDD",
          height: 56,
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          gap: 8,
          zIndex: 10,
        }}
      >
        <button style={{ flex: 1, height: 40, borderRadius: 10, border: "1px solid #0078D4", color: "#0078D4", fontSize: 15, fontWeight: 600, background: "white", cursor: "pointer" }}>
          📷 Add photos
        </button>
        <button
          onClick={handleCopyLink}
          style={{ flex: 1, height: 40, borderRadius: 10, border: "1px solid #E1DFDD", color: "#201F1E", fontSize: 15, background: "white", cursor: "pointer" }}
        >
          🔗 Copy link
        </button>
        <button style={{ flex: 1, height: 40, borderRadius: 10, background: "#0078D4", color: "white", fontSize: 15, fontWeight: 600, border: "none", cursor: "pointer" }}>
          ↗ Share album
        </button>
      </div>

      <ActionSheet
        isOpen={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title="Album options"
        options={[
          { label: "AI on — all features", onPress: () => {} },
          { label: "AI off — no processing", onPress: () => {} },
          { label: "Exclude from Memories only", onPress: () => {} },
          { label: "Exclude specific people...", variant: "destructive", onPress: () => {} },
          { label: "Cancel", variant: "cancel", onPress: () => {} },
        ]}
      />
    </div>
  );
}
