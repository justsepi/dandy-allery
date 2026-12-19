import { createTheme } from "@mui/material";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#18181b",
    },
    background: {
      default: "#ecebe8",
      paper: "#fdfdfb",
    },
    text: {
      primary: "#1c1917",
      secondary: "#78716c",
    },
  },
  typography: {
    fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
    h1: {
      fontSize: "1rem",
      fontWeight: "bolder",
    },
    h2: {
      fontSize: "0.95rem",
      fontWeight: 700,
      letterSpacing: "-0.03em",
      color: "#292524",
    },
    h4: {
      fontSize: "0.95rem",
      fontWeight: 600,
      letterSpacing: "-0.02em",
      h5: {
        fontSize: "1.05rem",
        fontWeight: "600",
        letterSpacing: "-0.015em",
        color: "#1c1917",
      },
    },
    h6: {
      fontSize: "0.95rem",
      fontWeight: 500,
      letterSpacing: "-0.01em",
    },
    body1: {
      fontSize: "0.95rem",
      lineHeight: 1.6,
      color: "#292524",
    },
    body2: {
      fontSize: "0.85rem",
      lineHeight: 1.5,
      color: "#57534e",
    },
    button: {
      textTransform: "none",
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 900,
          padding: "8px 20px",
        },
      },
    },
    MuiCard: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundColor: "#fdfdfb",
          padding: "16px 16px 28px 16px",
          border: "1px solid rgba(0, 0, 0, 0.06)",
          boxShadow: "0 4px 16px rgba(0, 0, 0, 0.06)",
          transition:
            "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 14px 28px rgba(0, 0, 0, 0.12)",
          },
        },
      },
    },
  },
});
