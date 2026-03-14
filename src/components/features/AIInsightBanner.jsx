import { motion } from "framer-motion";
import CopilotBadge from "../ui/CopilotBadge";
import { useNav } from "../../context/NavigationContext";

export default function AIInsightBanner() {
  const { navigate } = useNav();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.4 }}
      style={{
        margin: "0 16px",
        borderRadius: 16,
        background: "#F3E8FD",
        border: "1px solid #C7A8EC",
        padding: 16,
      }}
    >
      <CopilotBadge size="lg" label="Your Year in Photos" />
      <p
        style={{
          fontSize: 14,
          color: "#201F1E",
          lineHeight: 1.6,
          marginTop: 10,
        }}
      >
        This past year, you visited 4 cities, celebrated 2 birthdays, and
        captured 847 moments with family. Your most photographed person: Sarah
        (312 photos).
      </p>
      <button
        style={{
          fontSize: 14,
          fontWeight: 600,
          color: "#7719AA",
          marginTop: 10,
          background: "transparent",
          border: "none",
          cursor: "pointer",
          padding: 0,
        }}
      >
        View Full Story →
      </button>
    </motion.div>
  );
}
