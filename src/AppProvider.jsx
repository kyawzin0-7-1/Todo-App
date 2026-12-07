import App from "./App.jsx";

import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

import { CssBaseline } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { createContext, useMemo, useState } from "react";

export const AppContext = createContext();

export default function AppProvider() {
  const [mode, setMode] = useState("dark");

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: "#6366f1",
          },
          background: {
            default: mode === "dark" ? "#0f1117" : "#f5f6fa",
            paper: mode === "dark" ? "#191c25" : "#ffffff",
          },
        },

        typography: {
          fontFamily: "Roboto, sans-serif",
          button: {
            textTransform: "none",
            fontWeight: 600,
          },
        },

        shape: {
          borderRadius: 14,
        },
      }),
    [mode],
  );

  return (
    <AppContext.Provider value={{ mode, setMode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </AppContext.Provider>
  );
}
