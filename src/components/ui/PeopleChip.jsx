import { img } from "../../constants/design";

export default function PeopleChip({ person, size = 56 }) {
  const url = img(person.seed, 100, 100);

  return (
    <div
      className="flex flex-col items-center"
      style={{ gap: 6, cursor: "pointer" }}
    >
      <div
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          overflow: "hidden",
          border: "2px solid white",
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        }}
      >
        <img
          src={url}
          alt={person.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <span
        style={{
          fontSize: 12,
          color: "#201F1E",
          maxWidth: size,
          textAlign: "center",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {person.name}
      </span>
    </div>
  );
}
