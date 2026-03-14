import { motion } from "framer-motion";

export default function AIActivityRow({ entry, index, onAction }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06, duration: 0.3 }}
      style={{
        display: "flex",
        alignItems: "flex-start",
        padding: "12px 0",
        borderBottom: "1px solid #F3F2F1",
        gap: 12,
      }}
    >
      {/* Dot + line */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 4 }}>
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: entry.dotColor,
            flexShrink: 0,
          }}
        />
      </div>

      {/* Content */}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, color: "#201F1E" }}>{entry.event}</div>
        <div style={{ fontSize: 12, color: "#A19F9D", marginTop: 2 }}>{entry.time}</div>
      </div>

      {/* Action */}
      <button
        onClick={onAction}
        style={{
          fontSize: 13,
          color: "#0078D4",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          flexShrink: 0,
          padding: "2px 0",
        }}
      >
        {entry.action}
      </button>
    </motion.div>
  );
}
