import { Home, Image, Sparkles, Users, Folder } from "lucide-react";
import { motion } from "framer-motion";
import { useNav } from "../../context/NavigationContext";
import { NAV_TABS } from "../../constants/design";

const ICON_MAP = {
  Home:     Home,
  Image:    Image,
  Sparkles: Sparkles,
  Users:    Users,
  Folder:   Folder,
};

export default function BottomNav() {
  const { activeTab, switchTab } = useNav();

  return (
    <div
      className="shrink-0 flex"
      style={{
        height: 83,
        background: "white",
        borderTop: "1px solid #E1DFDD",
      }}
    >
      {NAV_TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        const Icon = ICON_MAP[tab.icon];
        const isMoments = tab.id === "MOMENTS";

        return (
          <motion.button
            key={tab.id}
            onClick={() => switchTab(tab.id)}
            className="flex-1 flex flex-col items-center justify-start pt-2 relative"
            style={{
              borderTop: isActive ? "2px solid #0078D4" : "2px solid transparent",
              background: "transparent",
              touchAction: "manipulation",
            }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <div className="relative">
              <Icon
                size={24}
                color={isActive ? "#0078D4" : "#A19F9D"}
                className={isMoments && isActive ? "animate-sparkle" : ""}
              />
              {isMoments && tab.badge && (
                <div
                  className="absolute -top-0.5 -right-0.5 rounded-full"
                  style={{ width: 6, height: 6, background: "#7719AA" }}
                />
              )}
            </div>
            <span
              style={{
                fontSize: 10,
                color: isActive ? "#0078D4" : "#A19F9D",
                marginTop: 3,
                fontWeight: isActive ? 600 : 400,
              }}
            >
              {tab.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
