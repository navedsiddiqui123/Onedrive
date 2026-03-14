import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Info, AlertCircle } from "lucide-react";

const TYPE_MAP = {
  success: { bg: "#107C10", Icon: CheckCircle2 },
  info:    { bg: "#0078D4", Icon: Info },
  error:   { bg: "#D83B01", Icon: AlertCircle },
};

export default function Toast({ message, type = "success", visible, onDismiss }) {
  const { bg, Icon } = TYPE_MAP[type] || TYPE_MAP.success;

  useEffect(() => {
    if (visible && onDismiss) {
      const t = setTimeout(onDismiss, 2500);
      return () => clearTimeout(t);
    }
  }, [visible, onDismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          style={{
            position: "absolute",
            top: 60,
            left: 16,
            right: 16,
            height: 44,
            borderRadius: 12,
            background: bg,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "0 16px",
            zIndex: 100,
          }}
        >
          <Icon size={16} color="white" />
          <span style={{ fontSize: 14, fontWeight: 600, color: "white" }}>
            {message}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
