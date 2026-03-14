import { Bell, Cloud, Package } from "lucide-react";
import { motion } from "framer-motion";
import StatusBar from "../components/shell/StatusBar";
import { useNav } from "../context/NavigationContext";
import { SCREENS, img } from "../constants/design";
import { mockData } from "../data/mockData";
import LifeStoryBanner from "../components/features/LifeStoryBanner";
import SharedAlbumCard from "../components/ui/SharedAlbumCard";
import StorageBar from "../components/ui/StorageBar";
import TopBar from "../components/shell/TopBar";

export default function HomeScreen() {
  const { navigate } = useNav();
  const { user, sharedAlbums } = mockData;

  const leftContent = (
    <div className="flex items-center gap-1.5">
      <Cloud size={20} color="#0078D4" />
      <span style={{ fontSize: 15, fontWeight: 600, color: "#201F1E" }}>OneDrive</span>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <StatusBar />
      <TopBar
        leftContent={leftContent}
        rightActions={["search", "bell"]}
      />

      {/* Avatar badge override — hack since TopBar doesn't support avatar */}
      <div
        style={{
          position: "absolute",
          top: 44 + 14,
          right: 16,
          display: "flex",
          alignItems: "center",
          gap: 8,
          zIndex: 11,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "#0078D4",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "auto",
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 600, color: "white" }}>
            {user.initials}
          </span>
        </div>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        {/* AI Memory Banner */}
        <LifeStoryBanner onPress={() => navigate(SCREENS.MOMENTS)} />

        {/* Recent Photos */}
        <div style={{ padding: "0 16px", marginTop: 4 }}>
          <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
            <span style={{ fontSize: 17, fontWeight: 600, color: "#201F1E" }}>Recent</span>
            <div className="flex items-center gap-2">
              <span style={{ fontSize: 13, color: "#A19F9D" }}>2,847 photos</span>
              <span style={{ color: "#A19F9D" }}>·</span>
              <button
                onClick={() => navigate(SCREENS.PHOTOS)}
                style={{ fontSize: 14, color: "#0078D4", background: "none", border: "none", cursor: "pointer" }}
              >
                See all
              </button>
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: 8,
            overflowX: "auto",
            padding: "0 16px",
            paddingBottom: 4,
          }}
        >
          {[20, 21, 22, 23, 24].map((seed, i) => (
            <div key={seed} style={{ position: "relative", flexShrink: 0 }}>
              <img
                src={img(seed, 144, 144)}
                alt=""
                style={{ width: 72, height: 72, borderRadius: 8, objectFit: "cover" }}
              />
              {i === 4 && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 8,
                    background: "rgba(0,0,0,0.5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ fontSize: 13, fontWeight: 600, color: "white" }}>+1.2k</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Shared With You */}
        <div style={{ padding: "16px 16px 0" }}>
          <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
            <span style={{ fontSize: 17, fontWeight: 600, color: "#201F1E" }}>Shared with you</span>
            <button
              onClick={() => navigate(SCREENS.SHARED)}
              style={{ fontSize: 14, color: "#0078D4", background: "none", border: "none", cursor: "pointer" }}
            >
              See all
            </button>
          </div>
          <div style={{ display: "flex", gap: 12, overflowX: "auto" }}>
            {sharedAlbums.slice(0, 2).map((album) => (
              <SharedAlbumCard
                key={album.id}
                album={album}
                onPress={() => navigate(SCREENS.ALBUM_DETAIL, { albumId: album.id })}
              />
            ))}
          </div>
        </div>

        {/* Storage */}
        <div
          style={{
            margin: "16px",
            background: "#FAF9F8",
            borderRadius: 12,
            padding: "14px 16px",
          }}
        >
          <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
            <div className="flex items-center gap-2">
              <Package size={16} color="#0078D4" />
              <span style={{ fontSize: 14, fontWeight: 600, color: "#201F1E" }}>OneDrive</span>
            </div>
            <button
              style={{ fontSize: 13, color: "#0078D4", background: "none", border: "none", cursor: "pointer" }}
            >
              Manage storage
            </button>
          </div>
          <StorageBar used={user.storageUsed} total={user.storageTotal} />
          <div style={{ fontSize: 12, color: "#A19F9D", marginTop: 4 }}>
            {user.storageUsed} GB of {user.storageTotal} GB used
          </div>
        </div>

        <div style={{ height: 100 }} />
      </div>
    </div>
  );
}
