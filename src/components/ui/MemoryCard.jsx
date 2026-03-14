import { motion } from "framer-motion";
import { MoreHorizontal, Play, Share2 } from "lucide-react";
import { img } from "../../constants/design";
import CopilotBadge from "./CopilotBadge";

export default function MemoryCard({ memory, onPress }) {
  return (
    <motion.div
      onClick={onPress}
      style={{
        width: "100%",
        height: 280,
        borderRadius: 16,
        overflow: "hidden",
        position: "relative",
        cursor: "pointer",
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Main photo */}
      <img
        src={img(memory.heroSeed, 600, 400)}
        alt={memory.title}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Peek photos */}
      {memory.seeds && memory.seeds[1] && (
        <img
          src={img(memory.seeds[1], 200, 280)}
          alt=""
          style={{
            position: "absolute",
            right: -20,
            top: 0,
            height: "100%",
            width: 120,
            objectFit: "cover",
            transform: "rotate(-3deg)",
            zIndex: 1,
            opacity: 0.8,
          }}
        />
      )}

      {/* Gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)",
          zIndex: 2,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: 16,
          zIndex: 3,
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CopilotBadge size="sm" />
            <span style={{ fontSize: 13, color: "white" }}>
              {memory.yearsAgo} years ago today
            </span>
          </div>
          <MoreHorizontal size={20} color="white" />
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, color: "white", marginTop: 4 }}>
          {memory.title}
        </div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 2 }}>
          {memory.dateRange} · {memory.photoCount} photos · {memory.people.join(", ")}
        </div>
        <div className="flex gap-2" style={{ marginTop: 12 }}>
          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              border: "1px solid white",
              color: "white",
              fontSize: 13,
              borderRadius: 8,
              padding: "8px 14px",
              background: "transparent",
              cursor: "pointer",
            }}
          >
            <Play size={13} fill="white" /> Play slideshow
          </button>
          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              border: "1px solid white",
              color: "white",
              fontSize: 13,
              borderRadius: 8,
              padding: "8px 14px",
              background: "transparent",
              cursor: "pointer",
            }}
          >
            <Share2 size={13} /> Share
          </button>
        </div>
      </div>
    </motion.div>
  );
}
