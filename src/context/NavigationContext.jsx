import { createContext, useContext, useState } from "react";
import { SCREENS } from "../constants/design";

const NavContext = createContext(null);

export function NavigationProvider({ children }) {
  const [screen, setScreen]       = useState(SCREENS.HOME);
  const [activeTab, setActiveTab] = useState("HOME");
  const [history, setHistory]     = useState([]);
  const [params, setParams]       = useState({});

  const navigate = (to, newParams = {}) => {
    setHistory(h => [...h, { screen, params }]);
    setParams(newParams);
    setScreen(to);
    if (["HOME", "PHOTOS", "MOMENTS", "SHARED", "FILES"].includes(to)) {
      setActiveTab(to);
    }
  };

  const goBack = () => {
    const prev = history[history.length - 1];
    if (prev) {
      setScreen(prev.screen);
      setParams(prev.params);
      setHistory(h => h.slice(0, -1));
    }
  };

  const switchTab = (tabId) => {
    setActiveTab(tabId);
    setHistory([]);
    setParams({});
    setScreen(tabId);
  };

  return (
    <NavContext.Provider value={{ screen, params, activeTab, navigate, goBack, switchTab }}>
      {children}
    </NavContext.Provider>
  );
}

export const useNav = () => useContext(NavContext);
