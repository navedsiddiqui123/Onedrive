import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shuffle, MoreHorizontal } from "lucide-react";
import StatusBar from "../components/shell/StatusBar";
import TopBar from "../components/shell/TopBar";
import CopilotBadge from "../components/ui/CopilotBadge";
import MilestoneCard from "../components/features/MilestoneCard";
import AIInsightBanner from "../components/features/AIInsightBanner";
import PeopleChip from "../components/ui/PeopleChip";
import Skeleton from "../components/ui/Skeleton";
import PhotoThumb from "../components/ui/PhotoThumb";
import { useNav } from "../context/NavigationContext";
import { SCREENS, img } from "../constants/design";
import { mockData } from "../data/mockData";

const YEARS = [2025, 2024, 2023, 2022, 2021];
const YEAR_SEEDS = {
  2025: [36, 37, 38, 39, 40, 41],
  2024: [42, 43, 44, 45, 46, 47],
  2023: [30, 31, 32, 33, 34, 35],
  2022: [48, 49, 50, 51, 52, 53],
  2021: [54, 55, 56, 57, 58, 59],
};
const AI_BADGE_SEEDS = { 2023: [30, 31], 2025: [36, 37] };

export default function MomentsScreen() {
  const { navigate } = useNav();
  const [activeYear, setActiveYear] = useState(2023);
  const [shuffleKey, setShuffleKey] = useState(0);
  const [shuffling, setShuffling] = useState(false);

  const handleShuffle = () => {
    setShuffling(true);
    setTimeout(() => {
      setShuffleKey(k => k + 1);
      setShuffling(false);
    }, 800);
  };

  const seeds = YEAR_SEEDS[activeYear] || YEAR_SEEDS[2023];
  const aiBadgeSet = AI_BADGE_SEEDS[activeYear] || [];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <StatusBar />
      <TopBar
        title="Moments"
        subtitle="AI-curated just for you"
        rightActions={["search", "more"]}
      />

      <div style={{ flex: 1, overflowY: "auto" }}>
        {/* Hero Memory Card — Today's Memory */}
        <motion.div
          onClick={() => navigate(SCREENS.MEMORY_DETAIL, { memoryId: "kyoto-trip" })}
          style={{
            margin: 16,
            borderRadius: 16,
            height: 280,
            overflow: "hidden",
            position: "relative",
            cursor: "pointer",
          }}
          whileTap={{ scale: 0.97 }}
        >
          <img
            src={img("kyoto1", 600, 400)}
            alt=""
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          />
          <img
            src={img("kyoto2", 200, 280)}
            alt=""
            style={{
              position: "absolute",
              right: -20,
              top: 0,
              height: "100%",
              width: 120,
              objectFit: "cover",
              transform: "rotate(-3deg)",
              zIndex: 1,
              opacity: 0.8,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 55%)",
              zIndex: 2,
            }}
          />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: 16, zIndex: 3 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <CopilotBadge size="sm" />
                <span style={{ fontSize: 13, color: "white" }}>3 years ago today</span>
              </div>
              <MoreHorizontal size={20} color="white" />
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "white", marginTop: 4 }}>
              Kyoto Spring Trip 🌸
            </div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 2 }}>
              March 13–15, 2023 · 12 photos · Sarah, Jun
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <button style={{ border: "1px solid white", color: "white", fontSize: 13, borderRadius: 8, padding: "8px 14px", background: "transparent", cursor: "pointer" }}>
                ▷ Play slideshow
              </button>
              <button style={{ border: "1px solid white", color: "white", fontSize: 13, borderRadius: 8, padding: "8px 14px", background: "transparent", cursor: "pointer" }}>
                ↗ Share memory
              </button>
            </div>
          </div>
        </motion.div>

        {/* On This Day */}
        <div style={{ padding: "0 16px" }}>
          <div style={{ fontSize: 17, fontWeight: 600, color: "#201F1E", marginBottom: 8 }}>
            On This Day · March 13
          </div>
        </div>

        {/* Year pills */}
        <div style={{ display: "flex", gap: 8, overflowX: "auto", padding: "0 16px 8px" }}>
          {YEARS.map((year) => (
            <motion.button
              key={year}
              onClick={() => setActiveYear(year)}
              style={{
                width: 52,
                height: 30,
                borderRadius: 15,
                fontSize: 13,
                fontWeight: activeYear === year ? 600 : 400,
                background: activeYear === year ? "#0078D4" : "#F3F2F1",
                color: activeYear === year ? "white" : "#201F1E",
                border: "none",
                cursor: "pointer",
                flexShrink: 0,
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.15 }}
            >
              {year}
            </motion.button>
          ))}
        </div>

        {/* Year photos grid */}
        <div style={{ padding: "0 16px", marginBottom: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
            {seeds.map((seed) => (
              <PhotoThumb
                key={seed}
                seed={seed}
                badges={aiBadgeSet.includes(seed) ? ["✨"] : []}
              />
            ))}
          </div>
        </div>

        {/* Life Milestones */}
        <div style={{ padding: "0 16px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <span style={{ fontSize: 17, fontWeight: 600, color: "#201F1E" }}>Your Life Milestones</span>
            <CopilotBadge size="md" />
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, overflowX: "auto", padding: "0 16px 16px" }}>
          {mockData.milestones.map((m) => (
            <MilestoneCard key={m.id} milestone={m} />
          ))}
        </div>

        {/* People */}
        <div style={{ padding: "0 16px" }}>
          <div style={{ fontSize: 17, fontWeight: 600, color: "#201F1E", marginBottom: 8 }}>
            People in Your Photos
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, overflowX: "auto", padding: "8px 16px" }}>
          {mockData.people.map((p) => (
            <PeopleChip key={p.id} person={p} />
          ))}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                background: "#EFF6FC",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 13,
                fontWeight: 600,
                color: "#0078D4",
              }}
            >
              +14
            </div>
            <span style={{ fontSize: 12, color: "#A19F9D" }}>more</span>
          </div>
        </div>

        {/* Photo Shuffle */}
        <div style={{ padding: "16px 16px 0" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontSize: 17, fontWeight: 600, color: "#201F1E" }}>Rediscover · Photo Shuffle</span>
            <button
              onClick={handleShuffle}
              style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 14, color: "#0078D4", background: "none", border: "none", cursor: "pointer" }}
            >
              <Shuffle size={14} /> Reshuffle
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2, borderRadius: 8, overflow: "hidden" }}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} style={{ aspectRatio: "1", position: "relative" }}>
                {shuffling ? (
                  <Skeleton style={{ position: "absolute", inset: 0, borderRadius: 0 }} />
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={`${shuffleKey}-${i}`}
                      src={img(40 + shuffleKey * 6 + i, 200, 200)}
                      alt=""
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* AI Narrative Banner */}
        <div style={{ marginTop: 16, marginBottom: 0 }}>
          <AIInsightBanner />
        </div>

        <div style={{ height: 100 }} />
      </div>
    </div>
  );
}
