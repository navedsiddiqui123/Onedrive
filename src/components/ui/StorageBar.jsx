export default function StorageBar({ used, total }) {
  const pct = (used / total) * 100;
  return (
    <div
      style={{
        height: 6,
        background: "#E1DFDD",
        borderRadius: 3,
        overflow: "hidden",
        width: "100%",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${pct}%`,
          background: "#0078D4",
          borderRadius: 3,
        }}
      />
    </div>
  );
}
