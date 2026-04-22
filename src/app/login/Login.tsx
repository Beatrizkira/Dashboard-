'use client';

import { useSession, signIn, signOut } from "next-auth/react";
import { Avatar, Button, Box, Typography } from "@mui/material";

const Login = () => {
    const { data: session } = useSession();

    if (session) {
        return (
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, p: 4 }}>
                <Avatar
                    alt={session.user?.name || "User"}
                    src={session.user?.image || ""}
                    sx={{ width: 64, height: 64 }}
                />
                <Typography variant="h6">
                    Conectado como: {session.user?.email}
                </Typography>
                <Button variant="contained" color="error" onClick={() => signOut()}>
                    Sign out
                </Button>
            </Box>
        );
    }

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, p: 4 }}>
            <Typography variant="h5">Por favor, conecte-se</Typography>
            <Button variant="contained" color="success" onClick={() => signIn('google')}>
                Sign in com Google
            </Button>
        </Box>
    );
};

export default Login;