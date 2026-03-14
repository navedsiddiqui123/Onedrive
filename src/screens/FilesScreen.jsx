import { Folder, FileText, Image, Music } from "lucide-react";
import StatusBar from "../components/shell/StatusBar";
import TopBar from "../components/shell/TopBar";

const FILES = [
  { icon: <Folder size={24} color="#0078D4" />, name: "Documents", count: "1,204 files", size: "2.1 GB" },
  { icon: <Image size={24} color="#7719AA" />, name: "Photos", count: "2,847 files", size: "48.3 GB" },
  { icon: <Music size={24} color="#038387" />, name: "Music", count: "312 files", size: "4.2 GB" },
  { icon: <FileText size={24} color="#D83B01" />, name: "Work", count: "89 files", size: "1.8 GB" },
];

export default function FilesScreen() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <StatusBar />
      <TopBar title="Files" rightActions={["search", "more"]} />

      <div style={{ flex: 1, overflowY: "auto", padding: "16px 16px" }}>
        <div
          style={{
            background: "#FAF9F8",
            borderRadius: 12,
            overflow: "hidden",
          }}
        >
          {FILES.map((f, i) => (
            <div
              key={f.name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "16px",
                borderBottom: i < FILES.length - 1 ? "1px solid #E1DFDD" : "none",
              }}
            >
              {f.icon}
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#201F1E" }}>{f.name}</div>
                <div style={{ fontSize: 13, color: "#A19F9D" }}>{f.count}</div>
              </div>
              <span style={{ fontSize: 13, color: "#A19F9D" }}>{f.size}</span>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 24,
            textAlign: "center",
            padding: "32px 16px",
            color: "#A19F9D",
          }}
        >
          <Folder size={48} color="#E1DFDD" style={{ margin: "0 auto 12px" }} />
          <div style={{ fontSize: 16, fontWeight: 600, color: "#605E5C" }}>Browse your files</div>
          <div style={{ fontSize: 14, marginTop: 4 }}>All your OneDrive files in one place</div>
        </div>
      </div>
    </div>
  );
}
