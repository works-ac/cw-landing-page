import type { PaletteMode } from "@mui/material";
import { createTheme } from "@mui/material/styles";

export const brandColors = {
  navy: "#0B136B",
  navyDark: "#070D4A",
  navyLight: "#1E2A8A",
  saffron: "#F38B20",
  saffronLight: "#FFF4E8",
  green: "#137806",
  greenLight: "#EBF7E9",
  slate900: "#0F172A",
  slate600: "#475569",
  surface: "#F8FAFC",
} as const;

export function getTheme(mode: PaletteMode) {
  const isDark = mode === "dark";

  return createTheme({
    palette: {
      mode,
      primary: isDark
        ? {
            main: "#3B82F6",
            dark: "#2563EB",
            light: "#60A5FA",
            contrastText: "#FFFFFF",
          }
        : {
            main: brandColors.navy,
            dark: brandColors.navyDark,
            light: brandColors.navyLight,
            contrastText: "#FFFFFF",
          },
      secondary: {
        main: brandColors.saffron,
        contrastText: "#FFFFFF",
      },
      success: {
        main: isDark ? "#22C55E" : brandColors.green,
      },
      background: isDark
        ? {
            default: "#060A14",
            paper: "#0F172A",
          }
        : {
            default: "#FFFFFF",
            paper: "#FFFFFF",
          },
      text: isDark
        ? {
            primary: "#F1F5F9",
            secondary: "#94A3B8",
          }
        : {
            primary: brandColors.slate900,
            secondary: brandColors.slate600,
          },
      divider: isDark ? "rgba(148, 163, 184, 0.14)" : "rgba(15, 23, 42, 0.08)",
    },
    typography: {
      fontFamily: '"Plus Jakarta Sans", "Segoe UI", Roboto, sans-serif',
      h1: {
        fontWeight: 800,
        letterSpacing: "-0.03em",
        lineHeight: 1.12,
      },
      h2: {
        fontWeight: 800,
        letterSpacing: "-0.02em",
        lineHeight: 1.2,
      },
      h3: {
        fontWeight: 700,
        letterSpacing: "-0.015em",
      },
      h6: {
        fontWeight: 700,
      },
      button: {
        fontWeight: 600,
        textTransform: "none",
      },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            paddingInline: 20,
            paddingBlock: 10,
            boxShadow: "none",
            "&:hover": {
              boxShadow: isDark
                ? "0 6px 18px rgba(59, 130, 246, 0.28)"
                : "0 6px 18px rgba(11, 19, 107, 0.16)",
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            border: isDark
              ? "1px solid rgba(148, 163, 184, 0.14)"
              : "1px solid rgba(15, 23, 42, 0.08)",
            boxShadow: isDark
              ? "0 4px 24px rgba(0, 0, 0, 0.35)"
              : "0 4px 20px rgba(15, 23, 42, 0.04)",
          },
        },
      },
    },
  });
}

export default getTheme("light");
