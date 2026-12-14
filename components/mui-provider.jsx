"use client";

import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";

const theme = createTheme({
  palette: {
    primary: { main: "#087f78", dark: "#06645f", contrastText: "#ffffff" },
    secondary: { main: "#e7a968" },
    background: { default: "#f7faf9", paper: "#ffffff" },
    text: { primary: "#203330", secondary: "#72817e" },
  },
  typography: {
    fontFamily: "var(--font-geist-sans), Arial, sans-serif",
    button: { textTransform: "none", fontWeight: 700 },
  },
  shape: { borderRadius: 12 },
});

export default function MuiProvider({ children }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
