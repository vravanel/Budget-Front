import { Container } from '@mui/material';
import { ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
}

function AuthLayout({ children }: AuthLayoutProps) {
    return (
        <div>
            <Container maxWidth="lg">
            {children}
            </Container>
        </div>
    )
}

export default AuthLayout;