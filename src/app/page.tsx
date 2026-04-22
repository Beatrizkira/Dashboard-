'use client';

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { signIn } from "next-auth/react";
import GoogleIcon from "@mui/icons-material/Google";
import DashboardIcon from "@mui/icons-material/Dashboard";

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) {
      router.push("/Dashboard");
    }
  }, [session, router]);

  if (status === "loading") {
    return (
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", bgcolor: "#0f172a" }}>
        <Typography sx={{ color: "#94a3b8" }}>Carregando...</Typography>
      </Box>
    );
  }

  if (session) return null;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        bgcolor: "#0f172a",
        gap: 3,
      }}
    >
      <DashboardIcon sx={{ fontSize: 64, color: "#3b82f6" }} />
      <Typography
        variant="h3"
        sx={{
          fontWeight: 700,
          background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Dashboard
      </Typography>
      <Typography variant="body1" sx={{ color: "#94a3b8", mb: 2 }}>
        Faça login para acessar o painel
      </Typography>
      <Button
        variant="contained"
        size="large"
        startIcon={<GoogleIcon />}
        onClick={() => signIn("google", { callbackUrl: "/Dashboard" })}
        sx={{
          borderRadius: "12px",
          textTransform: "none",
          fontWeight: 600,
          px: 4,
          py: 1.5,
          background: "linear-gradient(135deg, #3b82f6, #6366f1)",
          "&:hover": {
            background: "linear-gradient(135deg, #2563eb, #4f46e5)",
          },
        }}
      >
        Conectar com Google
      </Button>
    </Box>
  );
}
