import { motion } from "framer-motion";
import { Lock, CheckCircle2 } from "lucide-react";

export default function PrivacyStatusCard({ onViewLog }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        margin: "0 16px",
        borderRadius: 14,
        background: "white",
        border: "1px solid #E1DFDD",
        borderTop: "3px solid #107C10",
        padding: 16,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Shimmer sweep on mount */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: "200%" }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(90deg, transparent, rgba(16,124,16,0.08), transparent)",
          pointerEvents: "none",
        }}
      />

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <Lock size={20} color="#107C10" />
        <span style={{ fontSize: 16, fontWeight: 700, color: "#201F1E" }}>
          Your AI Privacy Status
        </span>
      </div>

      <div style={{ height: 1, background: "#E1DFDD", margin: "10px 0" }} />

      {[
        "On-device processing: ON",
        "No cloud training on your photos",
        "Last AI activity: 3 mins ago",
      ].map((text, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <CheckCircle2 size={16} color="#107C10" />
          <span style={{ fontSize: 14, fontWeight: i === 0 ? 600 : 400, color: "#201F1E" }}>
            {text}
          </span>
        </div>
      ))}

      <div style={{ textAlign: "right", marginTop: 10 }}>
        <button
          onClick={onViewLog}
          style={{
            fontSize: 13,
            color: "#0078D4",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
        >
          View AI activity log →
        </button>
      </div>
    </motion.div>
  );
}
