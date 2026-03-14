import { AnimatePresence, motion } from "framer-motion";
import { NavigationProvider, useNav } from "./context/NavigationContext";
import { SCREENS } from "./constants/design";
import PhoneFrame from "./components/shell/PhoneFrame";
import BottomNav from "./components/shell/BottomNav";

// Screens
import HomeScreen from "./screens/HomeScreen";
import MomentsScreen from "./screens/MomentsScreen";
import MemoryDetailScreen from "./screens/MemoryDetailScreen";
import SharedScreen from "./screens/SharedScreen";
import AlbumDetailScreen from "./screens/AlbumDetailScreen";
import CreateAlbumScreen from "./screens/CreateAlbumScreen";
import PrivacyVaultScreen from "./screens/PrivacyVaultScreen";
import PhotosScreen from "./screens/PhotosScreen";
import FilesScreen from "./screens/FilesScreen";

const SCREEN_MAP = {
  [SCREENS.HOME]:          HomeScreen,
  [SCREENS.PHOTOS]:        PhotosScreen,
  [SCREENS.MOMENTS]:       MomentsScreen,
  [SCREENS.SHARED]:        SharedScreen,
  [SCREENS.FILES]:         FilesScreen,
  [SCREENS.MEMORY_DETAIL]: MemoryDetailScreen,
  [SCREENS.ALBUM_DETAIL]:  AlbumDetailScreen,
  [SCREENS.CREATE_ALBUM]:  CreateAlbumScreen,
  [SCREENS.PRIVACY]:       PrivacyVaultScreen,
};

const TAB_ROOTS = new Set(["HOME", "PHOTOS", "MOMENTS", "SHARED", "FILES"]);

function ScreenRouter() {
  const { screen, history } = useNav();
  const isTabSwitch = TAB_ROOTS.has(screen) && history.length === 0;

  const Screen = SCREEN_MAP[screen] || HomeScreen;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={screen}
        initial={
          isTabSwitch
            ? { opacity: 0 }
            : { x: 30, opacity: 0 }
        }
        animate={{ x: 0, opacity: 1 }}
        exit={
          isTabSwitch
            ? { opacity: 0 }
            : { x: -20, opacity: 0 }
        }
        transition={{
          duration: isTabSwitch ? 0.15 : 0.2,
          ease: "easeOut",
        }}
        style={{
          flex: 1,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          willChange: "transform",
        }}
      >
        <Screen />
      </motion.div>
    </AnimatePresence>
  );
}

function AppInner() {
  return (
    <PhoneFrame>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <ScreenRouter />
        <BottomNav />
      </div>
    </PhoneFrame>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <AppInner />
    </NavigationProvider>
  );
}
