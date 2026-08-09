import { Outlet, Link, useNavigate } from "react-router-dom";

import {
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Box,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  Tooltip,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import { useState } from "react";

// Icons
import DashboardIcon from "@mui/icons-material/Dashboard";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import WaterDropIcon from "@mui/icons-material/WaterDrop";

const drawerWidth = 260;

export default function Layout() {
  const navigate = useNavigate();
  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const storedUser = localStorage.getItem("user");

  let user = {
    fullName: "Fitness User",
    role: "User",
  };

  try {
    if (storedUser) {
      user = JSON.parse(storedUser);
    }
  } catch {
    console.error("Invalid user data");
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setAnchorEl(null);

    navigate("/login", { replace: true });
  };

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleDrawerToggle = () => {
    setMobileOpen((previous) => !previous);
  };

  const menuItems = [
    {
      text: "Dashboard",
      icon: <DashboardIcon />,
      path: "/dashboard",
    },
    {
      text: "Workout Plan",
      icon: <FitnessCenterIcon />,
      path: "/workout",
    },
    {
      text: "Diet Plan",
      icon: <RestaurantIcon />,
      path: "/diet",
    },
    {
      text: "Progress",
      icon: <TrendingUpIcon />,
      path: "/progress",
    },
    {
      text: "Habit Tracker",
      icon: <WaterDropIcon />,
      path: "/tracker",
    },
    {
      text: "AI Fitness Coach",
      icon: <SmartToyIcon />,
      path: "/ai-coach",
    },
  ];

  const drawerContent = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* LOGO */}

      <Box
        sx={{
          px: 3,
          py: 3,
          display: "flex",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: "12px",
            background:
              "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.4rem",
            boxShadow:
              "0 5px 15px rgba(34,197,94,0.25)",
          }}
        >
          💪
        </Box>

        <Box>
          <Typography
            sx={{
              fontWeight: 800,
              fontSize: "1.15rem",
              color: "#ffffff",
            }}
          >
            FitnessZone
          </Typography>

          <Typography
            sx={{
              fontSize: "0.7rem",
              color: "#94a3b8",
            }}
          >
            AI Fitness Coach
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ borderColor: "#1e2937" }} />

      {/* MAIN MENU */}

      <Box sx={{ px: 2, pt: 3 }}>
        <Typography
          variant="overline"
          sx={{
            px: 1,
            color: "#64748b",
            fontWeight: 700,
            letterSpacing: 1.2,
          }}
        >
          MAIN MENU
        </Typography>

        <List sx={{ mt: 1 }}>
          {menuItems.map((item) => (
            <ListItem
              key={item.text}
              disablePadding
              sx={{ mb: 0.7 }}
            >
              <ListItemButton
                component={Link}
                to={item.path}
                onClick={() => {
                  if (isMobile) {
                    setMobileOpen(false);
                  }
                }}
                sx={{
                  borderRadius: 2.5,
                  minHeight: 48,
                  color: "#cbd5e1",

                  "&:hover": {
                    backgroundColor: "#1e2937",
                    color: "#ffffff",
                    transform: "translateX(5px)",
                    transition: "all 0.2s ease",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: "#4ade80",
                    minWidth: 42,
                  }}
                >
                  {item.icon}
                </ListItemIcon>

                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontWeight: 500,
                    fontSize: "0.92rem",
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>

      {/* BOTTOM */}

      <Box
        sx={{
          mt: "auto",
          p: 2,
        }}
      >
        <Divider
          sx={{
            mb: 2,
            borderColor: "#1e2937",
          }}
        />

        <ListItem disablePadding>
          <ListItemButton
            component={Link}
            to="/profile"
            onClick={() => {
              if (isMobile) {
                setMobileOpen(false);
              }
            }}
            sx={{
              borderRadius: 2.5,
              color: "#cbd5e1",

              "&:hover": {
                backgroundColor: "#1e2937",
              },
            }}
          >
            <ListItemIcon
              sx={{
                color: "#94a3b8",
                minWidth: 42,
              }}
            >
              <PersonIcon />
            </ListItemIcon>

            <ListItemText
              primary="My Profile"
              primaryTypographyProps={{
                fontSize: "0.9rem",
              }}
            />
          </ListItemButton>
        </ListItem>

        <Typography
          variant="caption"
          display="block"
          sx={{
            textAlign: "center",
            color: "#64748b",
            mt: 2,
          }}
        >
          © 2026 FitnessZone
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      {/* APP BAR */}

      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          zIndex: (theme) =>
            theme.zIndex.drawer + 1,

          background:
            "linear-gradient(90deg, #14532d 0%, #16a34a 100%)",

          boxShadow:
            "0 4px 20px rgba(22,163,74,0.25)",
        }}
      >
        <Toolbar
          sx={{
            justifyContent: "space-between",
            minHeight: "70px",
          }}
        >
          {/* LEFT */}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <IconButton
              color="inherit"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{
                display: {
                  xs: "flex",
                  md: "none",
                },
              }}
            >
              <MenuIcon />
            </IconButton>

            <Box
              sx={{
                display: {
                  xs: "flex",
                  md: "none",
                },
                alignItems: "center",
                gap: 1,
              }}
            >
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  backgroundColor: "white",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.2rem",
                }}
              >
                💪
              </Box>

              <Typography
                variant="h6"
                fontWeight="800"
              >
                FitnessZone
              </Typography>
            </Box>
          </Box>

          {/* USER */}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Box
              sx={{
                display: {
                  xs: "none",
                  sm: "block",
                },
                textAlign: "right",
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  color: "white",
                  fontWeight: 600,
                }}
              >
                {user.fullName || user.name}
              </Typography>

              <Typography
                sx={{
                  fontSize: "0.75rem",
                  color: "#dcfce7",
                  textTransform: "capitalize",
                }}
              >
                {user.role || "Fitness User"}
              </Typography>
            </Box>

            <Tooltip title="Account settings">
              <IconButton
                onClick={handleProfileMenuOpen}
                sx={{ p: 0 }}
              >
                <Avatar
                  sx={{
                    bgcolor: "#bbf7d0",
                    color: "#166534",
                    width: 42,
                    height: 42,
                    fontWeight: 700,
                    border:
                      "2px solid rgba(255,255,255,0.9)",
                  }}
                >
                  {(user.fullName || user.name)
                    ?.charAt(0)
                    ?.toUpperCase()}
                </Avatar>
              </IconButton>
            </Tooltip>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleProfileMenuClose}
              PaperProps={{
                elevation: 4,
                sx: {
                  borderRadius: 2,
                  minWidth: 200,
                  mt: 1,
                },
              }}
            >
              <MenuItem
                component={Link}
                to="/profile"
                onClick={handleProfileMenuClose}
              >
                <ListItemIcon>
                  <PersonIcon fontSize="small" />
                </ListItemIcon>

                My Profile
              </MenuItem>

              <Divider />

              <MenuItem
                onClick={handleLogout}
                sx={{
                  color: "#ef4444",
                }}
              >
                <ListItemIcon>
                  <LogoutIcon
                    fontSize="small"
                    sx={{
                      color: "#ef4444",
                    }}
                  />
                </ListItemIcon>

                Logout
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      {/* SIDEBAR */}

      <Box
        component="nav"
        sx={{
          width: {
            md: drawerWidth,
          },
          flexShrink: {
            md: 0,
          },
        }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: {
              xs: "block",
              md: "none",
            },

            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              backgroundColor: "#0f172a",
              color: "#e2e8f0",
            },
          }}
        >
          {drawerContent}
        </Drawer>

        <Drawer
          variant="permanent"
          sx={{
            display: {
              xs: "none",
              md: "block",
            },

            width: drawerWidth,
            flexShrink: 0,

            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              backgroundColor: "#0f172a",
              color: "#e2e8f0",
              borderRight:
                "1px solid #1e2937",
            },
          }}
          open
        >
          <Toolbar
            sx={{
              minHeight: "70px !important",
            }}
          />

          {drawerContent}
        </Drawer>
      </Box>

      {/* MAIN */}

      <Box
        component="main"
        sx={{
          flexGrow: 1,

          p: {
            xs: 2,
            sm: 3,
            md: 4,
          },

          backgroundColor: "#f8fafc",

          minHeight: "100vh",

          overflow: "auto",

          width: {
            md: `calc(100% - ${drawerWidth}px)`,
          },
        }}
      >
        <Toolbar
          sx={{
            minHeight: "70px !important",
          }}
        />

        <Outlet />
      </Box>
    </Box>
  );
}