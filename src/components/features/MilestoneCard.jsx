import { img } from "../../constants/design";

export default function MilestoneCard({ milestone }) {
  return (
    <div
      style={{
        width: 160,
        height: 200,
        borderRadius: 14,
        overflow: "hidden",
        position: "relative",
        flexShrink: 0,
        cursor: "pointer",
      }}
    >
      <img
        src={img(milestone.seed, 320, 400)}
        alt={milestone.title}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 50%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: 12,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 24, marginBottom: 4 }}>{milestone.emoji}</div>
        <div style={{ fontSize: 14, fontWeight: 600, color: "white" }}>{milestone.title}</div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>{milestone.date}</div>
      </div>
    </div>
  );
}
