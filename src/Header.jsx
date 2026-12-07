import { AppBar, Badge, IconButton, Toolbar, Typography } from "@mui/material";

import {
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
} from "@mui/icons-material";

import { useContext } from "react";
import { AppContext } from "./AppProvider";

export default function Header({ count }) {
  const { mode, setMode } = useContext(AppContext);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      className="app-header"
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
      }}
    >
      <Toolbar className="header-toolbar">
        <Typography className="brand-name">
          <span className="brand-icon">✓</span>
          TaskFlow
        </Typography>

        <Badge badgeContent={count} color="primary" showZero sx={{ mr: 2 }}>
          <Typography className="header-label">Remaining</Typography>
        </Badge>

        <IconButton
          onClick={() =>
            setMode((prev) => (prev === "dark" ? "light" : "dark"))
          }
          className="theme-button"
          aria-label="Toggle theme"
        >
          {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
