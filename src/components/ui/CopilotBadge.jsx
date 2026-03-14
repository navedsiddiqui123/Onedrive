import { motion } from "framer-motion";

function SparkleIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="white">
      <path d="M8 0L9.5 6.5L16 8L9.5 9.5L8 16L6.5 9.5L0 8L6.5 6.5L8 0Z" />
    </svg>
  );
}

export default function CopilotBadge({ size = "md", label }) {
  const configs = {
    sm: { iconSize: 12, fontSize: 0,  px: "6px", py: "2px", gap: 0 },
    md: { iconSize: 14, fontSize: 12, px: "8px", py: "4px", gap: 4, defaultLabel: "Copilot" },
    lg: { iconSize: 16, fontSize: 13, px: "10px", py: "4px", gap: 4 },
  };
  const c = configs[size] || configs.md;
  const displayLabel = label || c.defaultLabel;

  return (
    <motion.div
      className="inline-flex items-center"
      style={{
        background: "linear-gradient(135deg, #0078D4 0%, #7719AA 100%)",
        borderRadius: 12,
        padding: `${c.py} ${c.px}`,
        gap: c.gap,
      }}
      animate={{ opacity: [1, 0.85, 1] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.div
        animate={{ rotate: [0, 15, -5, 0], scale: [1, 1.2, 0.9, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <SparkleIcon size={c.iconSize} />
      </motion.div>
      {displayLabel && c.fontSize > 0 && (
        <span style={{ fontSize: c.fontSize, color: "white", fontWeight: 600 }}>
          {displayLabel}
        </span>
      )}
    </motion.div>
  );
}
