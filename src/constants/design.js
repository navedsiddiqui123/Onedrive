export const COLORS = {
  msBlue:        "#0078D4",
  msBlueDark:    "#005A9E",
  msBlueLight:   "#EFF6FC",
  msTeal:        "#038387",
  msPurple:      "#7719AA",
  msPurpleLight: "#F3E8FD",
  msGreen:       "#107C10",
  msGreenLight:  "#DFF6DD",
  msAmber:       "#D83B01",
  msAmberLight:  "#FFF4CE",
  border:        "#E1DFDD",
  textPrimary:   "#201F1E",
  textSecondary: "#605E5C",
  textTertiary:  "#A19F9D",
  surface:       "#FFFFFF",
  surfaceGray:   "#F8F9FA",
};

export const COPILOT_GRADIENT = "linear-gradient(135deg, #0078D4 0%, #7719AA 100%)";

export const SCREENS = {
  HOME:          "HOME",
  MOMENTS:       "MOMENTS",
  MEMORY_DETAIL: "MEMORY_DETAIL",
  SHARED:        "SHARED",
  ALBUM_DETAIL:  "ALBUM_DETAIL",
  CREATE_ALBUM:  "CREATE_ALBUM",
  PRIVACY:       "PRIVACY",
  PHOTOS:        "PHOTOS",
  FILES:         "FILES",
};

export const NAV_TABS = [
  { id: "HOME",    label: "Home",    icon: "Home" },
  { id: "PHOTOS",  label: "Photos",  icon: "Image" },
  { id: "MOMENTS", label: "Moments", icon: "Sparkles", badge: true },
  { id: "SHARED",  label: "Shared",  icon: "Users" },
  { id: "FILES",   label: "Files",   icon: "Folder" },
];

export const img = (seed, w = 400, h = 400) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;
