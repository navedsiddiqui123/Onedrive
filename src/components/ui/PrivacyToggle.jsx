import { motion } from "framer-motion";

export default function PrivacyToggle({
  label,
  description,
  isCloud,
  isPremium,
  locked,
  value,
  onChange,
}) {
  const handleToggle = () => {
    if (!locked) onChange(!value);
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "16px 0",
        borderBottom: "1px solid #E1DFDD",
        gap: 12,
      }}
    >
      {/* Left */}
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: "#201F1E" }}>{label}</span>
          {isPremium && (
            <span
              style={{
                fontSize: 11,
                background: "#7719AA",
                color: "white",
                borderRadius: 20,
                padding: "2px 8px",
                fontWeight: 600,
              }}
            >
              ✨ M365 Premium
            </span>
          )}
          {isCloud && (
            <span
              style={{
                fontSize: 11,
                background: "#FFF4CE",
                color: "#D83B01",
                borderRadius: 20,
                padding: "2px 8px",
                fontWeight: 600,
              }}
            >
              ☁ Cloud
            </span>
          )}
        </div>
        {description && (
          <p style={{ fontSize: 13, color: "#605E5C", marginTop: 2 }}>{description}</p>
        )}
      </div>

      {/* Right — Toggle */}
      {locked ? (
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div
            style={{
              width: 51,
              height: 31,
              borderRadius: 16,
              background: "#C8C6C4",
              opacity: 0.5,
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 2,
                left: 2,
                width: 27,
                height: 27,
                borderRadius: "50%",
                background: "white",
                boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
              }}
            />
          </div>
          <span style={{ fontSize: 13, color: "#0078D4", fontWeight: 500 }}>Upgrade</span>
        </div>
      ) : (
        <motion.button
          onClick={handleToggle}
          style={{
            width: 51,
            height: 31,
            borderRadius: 16,
            background: value ? "#0078D4" : "#C8C6C4",
            position: "relative",
            flexShrink: 0,
            border: "none",
            cursor: "pointer",
          }}
          animate={{ background: value ? "#0078D4" : "#C8C6C4" }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            animate={{ x: value ? 20 : 2 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            style={{
              position: "absolute",
              top: 2,
              left: 0,
              width: 27,
              height: 27,
              borderRadius: "50%",
              background: "white",
              boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
              willChange: "transform",
            }}
          />
        </motion.button>
      )}
    </div>
  );
}
