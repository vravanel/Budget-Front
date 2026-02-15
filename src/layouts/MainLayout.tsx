import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import Container from "@mui/material/Container";
import { ReactNode } from 'react';

interface MainLayoutProps {
  children: ReactNode;
}

function MainLayout({ children } : MainLayoutProps) {
  return (
    <>
      <AppBar position="static">
                <Toolbar>
                  <AccountBalanceWalletIcon sx={{ mr: 1 }} />
                  <Typography variant="h6" component="div">
                    Budget App
                  </Typography>
                </Toolbar>
              </AppBar>
      <Container maxWidth="xl">
        {children}
      </Container>
    </>
  );
}

export default MainLayout;