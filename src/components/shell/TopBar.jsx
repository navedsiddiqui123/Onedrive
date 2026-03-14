import { ChevronLeft, Search, MoreHorizontal, Bell, Plus, Info } from "lucide-react";
import { useNav } from "../../context/NavigationContext";

const ICON_MAP = {
  search: Search,
  more:   MoreHorizontal,
  bell:   Bell,
  plus:   Plus,
  info:   Info,
};

export default function TopBar({
  title,
  subtitle,
  showBack = false,
  rightActions = [],
  transparent = false,
  onRightAction,
  leftContent,
}) {
  const { goBack } = useNav();

  return (
    <div
      className="flex items-center shrink-0"
      style={{
        height: 52,
        background: transparent ? "transparent" : "white",
        borderBottom: transparent ? "none" : "1px solid #E1DFDD",
        padding: "0 16px",
        position: "relative",
        zIndex: 10,
      }}
    >
      {/* Left */}
      <div className="flex items-center" style={{ minWidth: 60 }}>
        {showBack ? (
          <button
            onClick={goBack}
            className="flex items-center gap-0.5"
            style={{ color: "#0078D4", touchAction: "manipulation" }}
          >
            <ChevronLeft size={24} color="#0078D4" />
            <span style={{ fontSize: 14, color: "#0078D4" }}>Back</span>
          </button>
        ) : leftContent ? (
          leftContent
        ) : null}
      </div>

      {/* Center */}
      <div className="flex-1 flex flex-col items-center justify-center">
        {title && (
          <span style={{ fontSize: 17, fontWeight: 600, color: transparent ? "white" : "#201F1E" }}>
            {title}
          </span>
        )}
        {subtitle && (
          <span style={{ fontSize: 12, color: "#7719AA", fontStyle: "italic" }}>
            {subtitle}
          </span>
        )}
      </div>

      {/* Right */}
      <div className="flex items-center gap-2" style={{ minWidth: 60, justifyContent: "flex-end" }}>
        {rightActions.map((action, i) => {
          const Icon = ICON_MAP[action];
          if (!Icon) return null;
          return (
            <button
              key={i}
              onClick={() => onRightAction && onRightAction(action)}
              style={{ padding: 4, touchAction: "manipulation" }}
            >
              <Icon size={22} color={transparent ? "white" : "#201F1E"} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
