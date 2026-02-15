import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1976D2" },
    secondary: { main: "#0288D1" },
    success: { main: "#43A047" },
    error: { main: "#E53935" },
    warning: { main: "#FB8C00" },
    info: { main: "#039BE5" },
    background: {
      default: "#FAFAFA",
      paper: "#FFFFFF",
    },
  },
  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
    h1: { fontSize: "2.5rem", fontWeight: 700 },
    h2: { fontSize: "2rem", fontWeight: 700 },
    h3: { fontSize: "1.5rem", fontWeight: 600 },
  },
  shape: {
    borderRadius: 12,
  },
});

export default theme;
