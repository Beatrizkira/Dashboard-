'use client';

import React, { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import PersonIcon from "@mui/icons-material/Person";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import DashboardIcon from "@mui/icons-material/Dashboard";
import Analytics from "./analytics/Analytics";
import Profile from "./profile/Profile";
import Settings from "./settings/Settings";

const DRAWER_WIDTH = 280;

const menuItems = [
  { label: "Análises", icon: <AnalyticsIcon />, key: "analytics" },
  { label: "Perfil", icon: <PersonIcon />, key: "profile" },
  { label: "Configurações", icon: <SettingsIcon />, key: "settings" },
];

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeSection, setActiveSection] = useState("analytics");

  if (status === "loading") {
    return (
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" }}>
        <Typography variant="h6" sx={{ color: "#94a3b8" }}>Carregando...</Typography>
      </Box>
    );
  }

  if (!session) {
    router.push("/");
    return null;
  }

  const renderContent = () => {
    switch (activeSection) {
      case "analytics":
        return <Analytics />;
      case "profile":
        return <Profile />;
      case "settings":
        return <Settings />;
      default:
        return <Analytics />;
    }
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#0f172a" }}>
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH,
            boxSizing: "border-box",
            bgcolor: "#1e293b",
            borderRight: "1px solid rgba(148, 163, 184, 0.1)",
            top: "64px",
            height: "calc(100% - 64px)",
            display: "flex",
            flexDirection: "column",
          },
        }}
      >
        {/* Sidebar Header */}
        <Box sx={{ p: 3, display: "flex", alignItems: "center", gap: 1.5 }}>
          <DashboardIcon sx={{ color: "#3b82f6", fontSize: 28 }} />
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "0.5px",
            }}
          >
            Dashboard
          </Typography>
        </Box>

        <Divider sx={{ borderColor: "rgba(148, 163, 184, 0.1)", mx: 2 }} />

        {/* Navigation */}
        <List sx={{ px: 1.5, py: 2, flex: 1 }}>
          {menuItems.map((item) => (
            <ListItem key={item.key} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => setActiveSection(item.key)}
                sx={{
                  borderRadius: "12px",
                  py: 1.5,
                  px: 2,
                  bgcolor: activeSection === item.key ? "rgba(59, 130, 246, 0.15)" : "transparent",
                  color: activeSection === item.key ? "#3b82f6" : "#94a3b8",
                  "&:hover": {
                    bgcolor: activeSection === item.key
                      ? "rgba(59, 130, 246, 0.2)"
                      : "rgba(148, 163, 184, 0.08)",
                  },
                  transition: "all 0.2s ease",
                }}
              >
                <ListItemIcon
                  sx={{
                    color: activeSection === item.key ? "#3b82f6" : "#64748b",
                    minWidth: 40,
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: activeSection === item.key ? 600 : 400,
                    fontSize: "0.95rem",
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Divider sx={{ borderColor: "rgba(148, 163, 184, 0.1)", mx: 2 }} />

        {/* User Profile + Logout */}
        <Box sx={{ p: 2 }}>
          <Paper
            elevation={0}
            sx={{
              p: 2,
              bgcolor: "rgba(148, 163, 184, 0.06)",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              mb: 1.5,
            }}
          >
            <Avatar
              alt={session.user?.name || "User"}
              src={session.user?.image || ""}
              sx={{ width: 40, height: 40, border: "2px solid rgba(59, 130, 246, 0.3)" }}
            />
            <Box sx={{ overflow: "hidden" }}>
              <Typography
                variant="body2"
                sx={{ fontWeight: 600, color: "#e2e8f0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
              >
                {session.user?.name || "Usuário"}
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: "#64748b", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", display: "block" }}
              >
                {session.user?.email || ""}
              </Typography>
            </Box>
          </Paper>

          <Button
            fullWidth
            variant="outlined"
            startIcon={<LogoutIcon />}
            onClick={() => signOut({ callbackUrl: "/" })}
            sx={{
              borderRadius: "12px",
              borderColor: "rgba(239, 68, 68, 0.3)",
              color: "#ef4444",
              textTransform: "none",
              fontWeight: 500,
              py: 1,
              "&:hover": {
                borderColor: "#ef4444",
                bgcolor: "rgba(239, 68, 68, 0.08)",
              },
            }}
          >
            Desconectar-se
          </Button>
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 4,
          ml: `${DRAWER_WIDTH}px`,
          bgcolor: "#0f172a",
          minHeight: "100vh",
        }}
      >
        {/* Page Title */}
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: "#f1f5f9",
              mb: 0.5,
            }}
          >
            {menuItems.find((item) => item.key === activeSection)?.label || "Dashboard"}
          </Typography>
          <Typography variant="body2" sx={{ color: "#64748b" }}>
            Bem-vindo de volta, {session.user?.name?.split(" ")[0] || "Usuário"}
          </Typography>
        </Box>

        {/* Content Area */}
        <Paper
          elevation={0}
          sx={{
            p: 4,
            bgcolor: "#1e293b",
            borderRadius: "16px",
            border: "1px solid rgba(148, 163, 184, 0.1)",
            minHeight: "60vh",
            color: "#e2e8f0",
          }}
        >
          {renderContent()}
        </Paper>
      </Box>
    </Box>
  );
}
