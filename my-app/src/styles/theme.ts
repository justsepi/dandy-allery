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
      primary: "#ecebe8",
      secondary: "#78716c",
    },
  },
  typography: {
    fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
    h4: {
      fontSize: "0.95rem",
      fontWeight: 600,
      letterSpacing: "-0.02em",
    },
    h6: {
      fontSize: "0.95rem",
      fontWeight: 500,
      letterSpacing: "-0.01em",
    },
    button: {
      textTransform: "none",
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 4,
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 999,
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
          padding: "12px 12px 18px 12px",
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
