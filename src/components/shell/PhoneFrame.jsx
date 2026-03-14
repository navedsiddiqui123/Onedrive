export default function PhoneFrame({ children }) {
  return (
    <div
      className="flex items-center justify-center"
      style={{ minHeight: "100vh", background: "#E8E8E8", padding: "24px 0" }}
    >
      {/* Dot grid background */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage: "radial-gradient(circle, #ccc 1px, transparent 1px)",
          backgroundSize: "20px 20px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Phone shell */}
      <div
        style={{
          position: "relative",
          width: 390,
          height: 844,
          background: "#1C1C1E",
          borderRadius: 54,
          boxShadow: "0 30px 80px rgba(0,0,0,0.4), inset 0 0 0 1.5px rgba(255,255,255,0.15)",
          transform: "scale(0.85)",
          transformOrigin: "center center",
          flexShrink: 0,
          zIndex: 1,
        }}
      >
        {/* Dynamic Island */}
        <div
          style={{
            position: "absolute",
            top: 14,
            left: "50%",
            transform: "translateX(-50%)",
            width: 126,
            height: 37,
            background: "#000",
            borderRadius: 20,
            zIndex: 20,
          }}
        />

        {/* Screen area */}
        <div
          style={{
            position: "absolute",
            inset: 8,
            background: "white",
            borderRadius: 46,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {children}
        </div>

        {/* Bottom home indicator */}
        <div
          style={{
            position: "absolute",
            bottom: 14,
            left: "50%",
            transform: "translateX(-50%)",
            width: 134,
            height: 5,
            background: "#333",
            borderRadius: 3,
            zIndex: 20,
          }}
        />
      </div>
    </div>
  );
}
