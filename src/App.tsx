import { ThemeProvider, CssBaseline } from "@mui/material";
import { BrowserRouter, Routes, Route } from "react-router";
import Login from "./pages/Login";
import Home from "./pages/Home";
import AuthLayout from "./layouts/AuthLayout";
import MainLayout from "./layouts/MainLayout";
import theme from "./theme/theme";
import Register from "./pages/Register";


function App() {
  return (
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
         <Routes>
          <Route path="/" element={<MainLayout><Home /></MainLayout>} />
           <Route path="/login" element={ <AuthLayout><Login /></AuthLayout>} />
           <Route path="/register" element={<AuthLayout><Register /></AuthLayout>} />
        </Routes>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
