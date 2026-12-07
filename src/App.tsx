import { useEffect, useMemo, useState } from "react";
import {
  Box,
  CssBaseline,
  ThemeProvider,
  type PaletteMode,
} from "@mui/material";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import { getTheme } from "./theme";
import { THEME_STORAGE_KEY } from "./app/constant";

function getInitialMode(): PaletteMode {
  if (typeof window === "undefined") {
    return "light";
  }

  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);

  if (saved === "light" || saved === "dark") {
    return saved;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export default function App() {
  const [mode, setMode] = useState<PaletteMode>(getInitialMode);

  useEffect(() => {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  }, [mode]);

  const theme = useMemo(() => getTheme(mode), [mode]);

  const handleToggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
      >
        <Navbar mode={mode} onToggleTheme={handleToggleTheme} />
        <Box component="main" sx={{ flexGrow: 1 }}>
          <HeroSection />
          <ServicesSection />
          <AboutSection />
          <ProjectsSection />
          <ContactSection />
        </Box>
        <Footer />
      </Box>
    </ThemeProvider>
  );
}
