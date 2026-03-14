import { motion } from "framer-motion";
import { img } from "../../constants/design";

const BADGE_MAP = {
  "✨": { bg: "#7719AA" },
  "👥": { bg: "#0078D4" },
  "🔒": { bg: "#605E5C" },
  "⭐": { bg: "#107C10" },
};

export default function PhotoThumb({ seed, size, badges = [], onPress, style }) {
  const url = img(seed, 300, 300);

  return (
    <motion.div
      onClick={onPress}
      className="relative overflow-hidden cursor-pointer"
      style={{
        borderRadius: 4,
        aspectRatio: "1",
        ...style,
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <img
        src={url}
        alt=""
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
      {badges.map((badge, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: 4,
            right: 4 + i * 22,
            width: 18,
            height: 18,
            borderRadius: "50%",
            background: BADGE_MAP[badge]?.bg || "#333",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 10,
          }}
        >
          {badge}
        </div>
      ))}
    </motion.div>
  );
}
