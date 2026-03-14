import { motion } from "framer-motion";
import { img } from "../../constants/design";

export default function LifeStoryBanner({ onPress }) {
  return (
    <motion.div
      onClick={onPress}
      style={{
        margin: 16,
        borderRadius: 16,
        background: "linear-gradient(135deg, #0078D4, #7719AA)",
        padding: 16,
        minHeight: 88,
        display: "flex",
        alignItems: "center",
        gap: 12,
        cursor: "pointer",
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Thumbnail */}
      <img
        src={img("kyoto1", 112, 112)}
        alt=""
        style={{
          width: 56,
          height: 56,
          borderRadius: 10,
          objectFit: "cover",
          flexShrink: 0,
        }}
      />

      {/* Content */}
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <motion.span
            animate={{ rotate: [0, 15, -5, 0], scale: [1, 1.2, 0.9, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ fontSize: 14 }}
          >
            ✨
          </motion.span>
          <span style={{ fontSize: 12, color: "white" }}>3 years ago today</span>
        </div>
        <div style={{ fontSize: 16, fontWeight: 600, color: "white", marginTop: 4 }}>
          Kyoto Spring Trip 🌸
        </div>
        <div style={{ textAlign: "right", marginTop: 4 }}>
          <span style={{ fontSize: 13, color: "white", textDecoration: "underline" }}>
            Relive →
          </span>
        </div>
      </div>
    </motion.div>
  );
}
