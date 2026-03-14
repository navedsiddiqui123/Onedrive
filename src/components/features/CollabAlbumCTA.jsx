import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useNav } from "../../context/NavigationContext";
import { SCREENS } from "../../constants/design";

export default function CollabAlbumCTA() {
  const { navigate } = useNav();

  return (
    <motion.div
      onClick={() => navigate(SCREENS.CREATE_ALBUM)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        margin: "0 16px",
        border: "2px dashed #C8C6C4",
        borderRadius: 14,
        padding: "24px 16px",
        textAlign: "center",
        background: "transparent",
        cursor: "pointer",
      }}
      whileTap={{ scale: 0.98 }}
    >
      <motion.div
        animate={{ boxShadow: ["0 0 0 0px rgba(0,120,212,0.3)", "0 0 0 6px rgba(0,120,212,0)", "0 0 0 0px rgba(0,120,212,0)"] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        style={{
          width: 56,
          height: 56,
          borderRadius: "50%",
          background: "#EFF6FC",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto",
        }}
      >
        <Plus size={32} color="#0078D4" />
      </motion.div>
      <div style={{ fontSize: 16, fontWeight: 600, color: "#201F1E", marginTop: 12 }}>
        Create Collaborative Album
      </div>
      <div
        style={{
          fontSize: 14,
          color: "#605E5C",
          lineHeight: 1.5,
          marginTop: 6,
          whiteSpace: "pre-line",
        }}
      >
        {"Anyone with the link can add photos —\nno Microsoft account needed"}
      </div>
      <button
        onClick={(e) => { e.stopPropagation(); navigate(SCREENS.CREATE_ALBUM); }}
        style={{
          marginTop: 14,
          background: "#0078D4",
          color: "white",
          fontSize: 15,
          fontWeight: 600,
          borderRadius: 10,
          padding: "12px 24px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Create Album →
      </button>
    </motion.div>
  );
}
