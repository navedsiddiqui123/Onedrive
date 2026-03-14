import { Wifi, Signal } from "lucide-react";

export default function StatusBar() {
  return (
    <div
      className="flex items-center justify-between px-6 shrink-0"
      style={{ height: 44, background: "transparent" }}
    >
      <span style={{ fontSize: 17, fontWeight: 600, color: "#201F1E" }}>9:41</span>
      <div className="flex items-center gap-1.5">
        <Signal size={16} color="#201F1E" />
        <Wifi size={16} color="#201F1E" />
        {/* Battery SVG */}
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
          <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="#201F1E" strokeOpacity="0.35" />
          <rect x="1.5" y="1.5" width="16.8" height="9" rx="2" fill="#201F1E" />
          <path d="M23 4.5V7.5C23.8284 7.15964 24.5 6.64018 24.5 6C24.5 5.35982 23.8284 4.84036 23 4.5Z" fill="#201F1E" fillOpacity="0.4" />
        </svg>
      </div>
    </div>
  );
}
