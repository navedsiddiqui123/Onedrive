import { motion } from "framer-motion";
import StatusBar from "../components/shell/StatusBar";
import TopBar from "../components/shell/TopBar";
import SharedAlbumCard from "../components/ui/SharedAlbumCard";
import CollabAlbumCTA from "../components/features/CollabAlbumCTA";
import { useNav } from "../context/NavigationContext";
import { SCREENS } from "../constants/design";
import { mockData } from "../data/mockData";

export default function SharedScreen() {
  const { navigate } = useNav();
  const { sharedAlbums } = mockData;

  const sharedWithYou = sharedAlbums.filter(a => a.id !== "family-vacation");
  const yourAlbums = sharedAlbums.filter(a => a.id === "family-vacation");

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <StatusBar />
      <TopBar
        title="Shared"
        rightActions={["plus"]}
        onRightAction={() => navigate(SCREENS.CREATE_ALBUM)}
      />

      <div style={{ flex: 1, overflowY: "auto" }}>
        {/* Shared with you */}
        <div style={{ padding: "16px 16px 0" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ fontSize: 17, fontWeight: 600, color: "#201F1E" }}>Shared with you</span>
            <button style={{ fontSize: 14, color: "#0078D4", background: "none", border: "none", cursor: "pointer" }}>
              See all
            </button>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {sharedWithYou.map((album) => (
              <SharedAlbumCard
                key={album.id}
                album={album}
                onPress={() => navigate(SCREENS.ALBUM_DETAIL, { albumId: album.id })}
              />
            ))}
          </div>
        </div>

        {/* Your albums */}
        <div style={{ padding: "16px 16px 0" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ fontSize: 17, fontWeight: 600, color: "#201F1E" }}>Your albums</span>
            <button style={{ fontSize: 14, color: "#0078D4", background: "none", border: "none", cursor: "pointer" }}>
              See all
            </button>
          </div>
          {yourAlbums.map((album) => (
            <SharedAlbumCard
              key={album.id}
              album={album}
              wide
              onPress={() => navigate(SCREENS.ALBUM_DETAIL, { albumId: album.id })}
            />
          ))}
        </div>

        {/* Create Album CTA */}
        <div style={{ marginTop: 20, marginBottom: 0 }}>
          <CollabAlbumCTA />
        </div>

        <div style={{ height: 100 }} />
      </div>
    </div>
  );
}
