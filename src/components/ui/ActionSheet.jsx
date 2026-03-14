import { motion, AnimatePresence } from "framer-motion";

export default function ActionSheet({ isOpen, onClose, title, options = [], inputContent }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(0,0,0,0.4)",
              zIndex: 40,
            }}
          />

          {/* Sheet */}
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              background: "white",
              borderRadius: "20px 20px 0 0",
              zIndex: 50,
              paddingBottom: 34,
            }}
          >
            {/* Handle */}
            <div className="flex justify-center" style={{ marginTop: 8 }}>
              <div
                style={{
                  width: 36,
                  height: 4,
                  background: "#C8C6C4",
                  borderRadius: 2,
                }}
              />
            </div>

            {/* Title */}
            {title && (
              <div
                style={{
                  fontSize: 13,
                  color: "#A19F9D",
                  textAlign: "center",
                  padding: "8px 16px",
                }}
              >
                {title}
              </div>
            )}

            {/* Extra content (e.g. input) */}
            {inputContent && (
              <div style={{ padding: "8px 16px" }}>{inputContent}</div>
            )}

            {/* Options */}
            <div>
              {options.map((opt, i) => {
                if (opt.variant === "cancel") {
                  return (
                    <div key={i} style={{ marginTop: 8 }}>
                      <button
                        onClick={() => { opt.onPress && opt.onPress(); onClose(); }}
                        style={{
                          width: "100%",
                          height: 52,
                          display: "flex",
                          alignItems: "center",
                          padding: "0 16px",
                          borderTop: "1px solid #F3F2F1",
                          background: "white",
                          fontSize: 17,
                          fontWeight: 700,
                          color: "#0078D4",
                          cursor: "pointer",
                        }}
                      >
                        {opt.label}
                      </button>
                    </div>
                  );
                }
                return (
                  <button
                    key={i}
                    onClick={() => { opt.onPress && opt.onPress(); onClose(); }}
                    style={{
                      width: "100%",
                      height: 52,
                      display: "flex",
                      alignItems: "center",
                      padding: "0 16px",
                      borderBottom: "1px solid #F3F2F1",
                      background: "white",
                      fontSize: 17,
                      color: opt.variant === "destructive" ? "#EF4444" : "#201F1E",
                      gap: 12,
                      cursor: "pointer",
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
