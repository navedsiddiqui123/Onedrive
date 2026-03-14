import { motion } from "framer-motion";
import { img } from "../../constants/design";

export default function SharedAlbumCard({ album, onPress, wide }) {
  const collage = album.collageSeeds || [];

  return (
    <motion.div
      onClick={onPress}
      style={{
        width: wide ? "100%" : "calc(50% - 6px)",
        height: wide ? 140 : 200,
        borderRadius: 12,
        overflow: "hidden",
        background: "white",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        cursor: "pointer",
        display: "flex",
        flexDirection: wide ? "row" : "column",
        flexShrink: 0,
      }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {/* Photo collage */}
      <div
        style={{
          width: wide ? "40%" : "100%",
          height: wide ? "100%" : "60%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "1fr 1fr",
          position: "relative",
          flexShrink: 0,
        }}
      >
        {collage.slice(0, 4).map((seed, i) => (
          <img
            key={i}
            src={img(seed, 200, 200)}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ))}
        {album.hasAIActivity && (
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              background: "#107C10",
              padding: "4px 8px",
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            <span style={{ fontSize: 11, color: "white", fontWeight: 600 }}>
              ✨ AI added {album.aiAddedCount} photos
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div
        style={{
          padding: 10,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div
            style={{
              fontSize: wide ? 15 : 14,
              fontWeight: 600,
              color: "#201F1E",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {album.emoji} {album.title}
          </div>
          <div style={{ fontSize: 12, color: "#605E5C", marginTop: 2 }}>
            {album.photoCount} photos · {album.contributors.length} contributors
          </div>
        </div>

        {/* Contributors */}
        <div style={{ display: "flex", alignItems: "center" }}>
          {album.contributors.slice(0, 3).map((c, i) => (
            <img
              key={i}
              src={img(c.seed, 60, 60)}
              alt={c.name}
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid white",
                marginLeft: i > 0 ? -8 : 0,
              }}
            />
          ))}
          {album.extraContributors > 0 && (
            <span
              style={{
                fontSize: 11,
                color: "#605E5C",
                marginLeft: 4,
              }}
            >
              +{album.extraContributors}
            </span>
          )}
        </div>

        <div style={{ fontSize: 11, color: "#A19F9D" }}>
          Last added: {album.lastAdded}
        </div>

        {wide && album.hasAIActivity && (
          <div
            style={{
              background: "#DFF6DD",
              borderRadius: 6,
              padding: "6px 10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: 6,
            }}
          >
            <span style={{ fontSize: 12, color: "#107C10", fontWeight: 600 }}>
              ✨ AI added {album.aiAddedCount} new photos from {album.aiAddedBy}
            </span>
            <span style={{ fontSize: 12, color: "#0078D4" }}>Review</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
