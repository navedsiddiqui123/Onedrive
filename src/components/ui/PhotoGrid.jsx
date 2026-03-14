import PhotoThumb from "./PhotoThumb";

export default function PhotoGrid({ photos, groupByDate }) {
  if (!groupByDate || !photos[0]?.month) {
    // Flat grid
    return (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
        {photos.map((p, i) => (
          <PhotoThumb key={i} seed={p.seed || p} badges={p.badges} onPress={p.onPress} />
        ))}
      </div>
    );
  }

  // Grouped by date
  const groups = {};
  photos.forEach((p) => {
    const key = p.month;
    if (!groups[key]) groups[key] = [];
    groups[key].push(p);
  });

  return (
    <div>
      {Object.entries(groups).map(([month, items]) => (
        <div key={month}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "#605E5C",
              padding: "12px 0 6px",
            }}
          >
            {month} · {items.length} photos
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
            {items.map((p, i) => (
              <PhotoThumb key={i} seed={p.seed} badges={p.badges} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
