import { Routes, Route, Navigate, Outlet } from "react-router-dom";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

import {
  Signup,
  Login,
  Dashboard,
  FitnessProfile,
} from "./pages";

import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Divider,
  Avatar,
  Button,
} from "@mui/material";

// ======================================================
// REUSABLE COMING SOON
// ======================================================

function ComingSoon({ title, description, icon }) {
  return (
    <Box
      sx={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 3,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: { xs: 4, md: 6 },
          borderRadius: 4,
          textAlign: "center",
          maxWidth: 520,
          width: "100%",
          background:
            "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
          border: "1px solid #bbf7d0",
        }}
      >
        <Box
          sx={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            bgcolor: "#16a34a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
            mb: 3,
            fontSize: 36,
          }}
        >
          {icon}
        </Box>

        <Typography
          variant="h4"
          fontWeight="700"
          sx={{ color: "#14532d", mb: 1.5 }}
        >
          {title}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "#166534",
            opacity: 0.9,
            lineHeight: 1.6,
          }}
        >
          {description}
        </Typography>

        <Box
          sx={{
            mt: 4,
            py: 1.2,
            px: 3,
            display: "inline-block",
            borderRadius: 99,
            bgcolor: "#16a34a",
            color: "white",
            fontWeight: 600,
            fontSize: "0.9rem",
          }}
        >
          Coming Soon
        </Box>
      </Paper>
    </Box>
  );
}

// ======================================================
// WORKOUT PAGE
// ======================================================

function Workout() {
  const workouts = [
    {
      day: "Monday",
      title: "Upper Body Strength",
      duration: "45 min",
      difficulty: "Intermediate",
      exercises: [
        { name: "Push-ups", sets: "3 × 12" },
        {
          name: "Dumbbell Shoulder Press",
          sets: "3 × 10",
        },
        {
          name: "Bent Over Rows",
          sets: "3 × 12",
        },
        { name: "Bicep Curls", sets: "3 × 15" },
        { name: "Tricep Dips", sets: "3 × 12" },
      ],
    },
    {
      day: "Wednesday",
      title: "Lower Body Power",
      duration: "50 min",
      difficulty: "Intermediate",
      exercises: [
        { name: "Squats", sets: "4 × 12" },
        { name: "Lunges", sets: "3 × 10 each" },
        { name: "Deadlifts", sets: "3 × 10" },
        { name: "Calf Raises", sets: "3 × 15" },
        { name: "Glute Bridges", sets: "3 × 15" },
      ],
    },
    {
      day: "Friday",
      title: "Full Body HIIT",
      duration: "40 min",
      difficulty: "Advanced",
      exercises: [
        { name: "Burpees", sets: "4 × 10" },
        {
          name: "Mountain Climbers",
          sets: "3 × 30s",
        },
        { name: "Jump Squats", sets: "3 × 15" },
        { name: "Plank", sets: "3 × 45s" },
        { name: "High Knees", sets: "3 × 30s" },
      ],
    },
  ];

  return (
    <Box sx={{ pb: 5 }}>
      <Box
        sx={{
          mb: 4,
          p: { xs: 3, md: 4 },
          borderRadius: 4,
          background:
            "linear-gradient(135deg, #14532d 0%, #166534 50%, #22c55e 100%)",
          color: "white",
        }}
      >
        <Typography variant="h4" fontWeight="700">
          Your Workout Plan 💪
        </Typography>

        <Typography sx={{ mt: 1, opacity: 0.9 }}>
          Personalized training schedule for this week
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {workouts.map((workout, index) => (
          <Grid key={index} size={{ xs: 12, md: 4 }}>
            <Card
              sx={{
                height: "100%",
                borderRadius: 3,
                boxShadow: "0 8px 25px rgba(0,0,0,0.07)",
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 2,
                  }}
                >
                  <Chip
                    label={workout.day}
                    sx={{
                      bgcolor: "#dcfce7",
                      color: "#166534",
                      fontWeight: 600,
                    }}
                  />

                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {workout.duration}
                  </Typography>
                </Box>

                <Typography
                  variant="h6"
                  fontWeight="700"
                  sx={{ mb: 1 }}
                >
                  {workout.title}
                </Typography>

                <Chip
                  label={workout.difficulty}
                  size="small"
                  sx={{
                    mb: 2,
                    bgcolor:
                      workout.difficulty === "Advanced"
                        ? "#fee2e2"
                        : "#fef3c7",
                    color:
                      workout.difficulty === "Advanced"
                        ? "#b91c1c"
                        : "#b45309",
                  }}
                />

                <Divider sx={{ my: 2 }} />

                {workout.exercises.map((ex, i) => (
                  <Box
                    key={i}
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      py: 1,
                      borderBottom:
                        i !== workout.exercises.length - 1
                          ? "1px solid #f3f4f6"
                          : "none",
                    }}
                  >
                    <Typography variant="body2">
                      {ex.name}
                    </Typography>

                    <Typography
                      variant="body2"
                      fontWeight="600"
                      color="text.secondary"
                    >
                      {ex.sets}
                    </Typography>
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

// ======================================================
// DIET PAGE
// ======================================================

function Diet() {
  const meals = [
    {
      time: "Breakfast",
      calories: 420,
      items: [
        { name: "Oatmeal with Banana", cal: 280 },
        { name: "Boiled Eggs (2)", cal: 140 },
      ],
      color: "#fef3c7",
    },
    {
      time: "Lunch",
      calories: 550,
      items: [
        { name: "Grilled Chicken Breast", cal: 280 },
        { name: "Brown Rice", cal: 180 },
        { name: "Mixed Salad", cal: 90 },
      ],
      color: "#dcfce7",
    },
    {
      time: "Snack",
      calories: 180,
      items: [
        { name: "Greek Yogurt", cal: 120 },
        { name: "Handful of Almonds", cal: 60 },
      ],
      color: "#e0e7ff",
    },
    {
      time: "Dinner",
      calories: 480,
      items: [
        { name: "Baked Salmon", cal: 250 },
        { name: "Steamed Vegetables", cal: 100 },
        { name: "Quinoa", cal: 130 },
      ],
      color: "#fce7f3",
    },
  ];

  const totalCalories = meals.reduce(
    (sum, meal) => sum + meal.calories,
    0
  );

  const goalCalories = 1850;

  const progress = Math.min(
    100,
    (totalCalories / goalCalories) * 100
  );

  return (
    <Box sx={{ pb: 5 }}>
      <Box
        sx={{
          mb: 4,
          p: { xs: 3, md: 4 },
          borderRadius: 4,
          background:
            "linear-gradient(135deg, #14532d 0%, #166534 50%, #22c55e 100%)",
          color: "white",
        }}
      >
        <Typography variant="h4" fontWeight="700">
          Your Diet Plan 🥗
        </Typography>

        <Typography sx={{ mt: 1, opacity: 0.9 }}>
          Today's meal plan • {totalCalories} / {goalCalories} kcal
        </Typography>

        <Box sx={{ mt: 3 }}>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 10,
              borderRadius: 5,
              bgcolor: "rgba(255,255,255,0.25)",
              "& .MuiLinearProgress-bar": {
                bgcolor: "white",
              },
            }}
          />
        </Box>
      </Box>

      <Grid container spacing={3}>
        {meals.map((meal, index) => (
          <Grid
            key={index}
            size={{ xs: 12, sm: 6, md: 3 }}
          >
            <Card
              sx={{
                height: "100%",
                borderRadius: 3,
                boxShadow:
                  "0 8px 25px rgba(0,0,0,0.07)",
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    bgcolor: meal.color,
                    mb: 2,
                    textAlign: "center",
                  }}
                >
                  <Typography fontWeight="700">
                    {meal.time}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {meal.calories} kcal
                  </Typography>
                </Box>

                {meal.items.map((item, i) => (
                  <Box
                    key={i}
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      py: 1.2,
                      borderBottom:
                        i !== meal.items.length - 1
                          ? "1px solid #f3f4f6"
                          : "none",
                    }}
                  >
                    <Typography variant="body2">
                      {item.name}
                    </Typography>

                    <Typography
                      variant="body2"
                      fontWeight="600"
                      color="text.secondary"
                    >
                      {item.cal}
                    </Typography>
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

// ======================================================
// TRACKER
// ======================================================

function Tracker() {
  return (
    <ComingSoon
      title="Daily Tracker 📊"
      description="Track your daily water, meals, workout, sleep and weight."
      icon="📊"
    />
  );
}

// ======================================================
// PROGRESS
// ======================================================

function Progress() {
  return (
    <ComingSoon
      title="Progress 📈"
      description="Your fitness progress, weight changes and achievements will appear here."
      icon="📈"
    />
  );
}

// ======================================================
// AI COACH
// ======================================================

function AICoach() {
  const tips = [
    {
      title: "Stay Consistent",
      message:
        "Even 20 minutes of exercise daily is better than 2 hours once a week.",
      type: "Motivation",
    },
    {
      title: "Protein Intake",
      message:
        "Aim for 1.6–2.2g of protein per kg of body weight to support muscle recovery.",
      type: "Nutrition",
    },
    {
      title: "Sleep Matters",
      message:
        "Target 7–9 hours of quality sleep every night.",
      type: "Recovery",
    },
    {
      title: "Progressive Overload",
      message:
        "Gradually increase weight or reps every week.",
      type: "Training",
    },
  ];

  return (
    <Box sx={{ pb: 5 }}>
      <Box
        sx={{
          mb: 4,
          p: { xs: 3, md: 4 },
          borderRadius: 4,
          background:
            "linear-gradient(135deg, #14532d 0%, #166534 50%, #22c55e 100%)",
          color: "white",
        }}
      >
        <Typography variant="h4" fontWeight="700">
          AI Fitness Coach 🤖
        </Typography>

        <Typography sx={{ mt: 1, opacity: 0.9 }}>
          Personalized tips and guidance for your fitness journey
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {tips.map((tip, index) => (
          <Grid key={index} size={{ xs: 12, sm: 6 }}>
            <Card
              sx={{
                height: "100%",
                borderRadius: 3,
                boxShadow:
                  "0 8px 25px rgba(0,0,0,0.07)",
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Chip
                  label={tip.type}
                  size="small"
                  sx={{
                    mb: 1.5,
                    bgcolor: "#dcfce7",
                    color: "#166534",
                    fontWeight: 600,
                  }}
                />

                <Typography
                  fontWeight="700"
                  sx={{ mb: 1 }}
                >
                  {tip.title}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  {tip.message}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

// ======================================================
// PROFILE
// ======================================================

function Profile() {
  let user = {};

  try {
    const storedUser = localStorage.getItem("user");

    user = storedUser
      ? JSON.parse(storedUser)
      : {};
  } catch {
    user = {};
  }

  return (
    <Box sx={{ pb: 5 }}>
      <Typography
        variant="h4"
        fontWeight="700"
        sx={{ mb: 3 }}
      >
        My Profile 👤
      </Typography>

      <Card sx={{ borderRadius: 3 }}>
        <CardContent sx={{ p: 4 }}>
          <Avatar
            sx={{
              width: 70,
              height: 70,
              bgcolor: "#16a34a",
              mb: 2,
              fontSize: 30,
            }}
          >
            {user.fullName
              ?.charAt(0)
              ?.toUpperCase() || "U"}
          </Avatar>

          <Typography variant="h5" fontWeight="700">
            {user.fullName || "Fitness User"}
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ mt: 1 }}
          >
            Email: {user.email || "Not available"}
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ mt: 1 }}
          >
            Role: { user.role || "user"}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}

// ======================================================
// ADMIN PAGES
// ======================================================

function AdminDashboard() {
  const stats = [
    ["Users", "0"],
    ["Plans", "0"],
    ["Reports", "0"],
    ["AI Chats", "0"],
  ];

  return (
    <Box sx={{ pb: 5 }}>
      <Typography
        variant="h4"
        fontWeight="700"
        sx={{ mb: 1 }}
      >
        Admin Dashboard 🛡️
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mb: 4 }}
      >
        Welcome to the FitnessZone administration panel.
      </Typography>

      <Grid container spacing={3}>
        {stats.map(([title, value]) => (
          <Grid
            key={title}
            size={{ xs: 12, sm: 6, md: 3 }}
          >
            <Card
              sx={{
                borderRadius: 3,
                boxShadow:
                  "0 8px 25px rgba(0,0,0,0.07)",
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography color="text.secondary">
                  {title}
                </Typography>

                <Typography
                  variant="h3"
                  fontWeight="700"
                  sx={{
                    mt: 1,
                    color: "#16a34a",
                  }}
                >
                  {value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

function AdminUsers() {
  return (
    <ComingSoon
      title="Manage Users 👥"
      description="Admin can manage FitnessZone users here."
      icon="👥"
    />
  );
}

function AdminPlans() {
  return (
    <ComingSoon
      title="Manage Plans 📋"
      description="Admin can review and manage diet and workout plans here."
      icon="📋"
    />
  );
}

function AdminAnalytics() {
  return (
    <ComingSoon
      title="Analytics 📈"
      description="FitnessZone analytics will appear here."
      icon="📈"
    />
  );
}

function AdminModeration() {
  return (
    <ComingSoon
      title="Moderation 🛡️"
      description="Images and AI chats will be moderated here."
      icon="🛡️"
    />
  );
}

function AdminLogs() {
  return (
    <ComingSoon
      title="System Logs 📝"
      description="Admin activity logs will appear here."
      icon="📝"
    />
  );
}

// ======================================================
// USER PANEL
// ======================================================

function UserPanel() {
  return (
    <ProtectedRoute allowedRoles={["user", "admin"]}>
      <Layout />
    </ProtectedRoute>
  );
}

// ======================================================
// ADMIN PANEL
// ======================================================

function AdminPanel() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <Layout />
    </ProtectedRoute>
  );
}

// ======================================================
// APP
// ======================================================

function App() {
  return (
    <Routes>

      {/* ==================================================
          PUBLIC
      ================================================== */}

      <Route
        path="/signup"
        element={<Signup />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      {/* ==================================================
          USER PANEL
      ================================================== */}

      <Route
        path="/"
        element={<UserPanel />}
      >
        <Route
          index
          element={
            <Navigate
              to="/dashboard"
              replace
            />
          }
        />

        <Route
          path="dashboard"
          element={<Dashboard />}
        />

        <Route
          path="fitness-profile"
          element={<FitnessProfile />}
        />

        <Route
          path="workout"
          element={<Workout />}
        />

        <Route
          path="diet"
          element={<Diet />}
        />

        <Route
          path="progress"
          element={<Progress />}
        />

        <Route
          path="tracker"
          element={<Tracker />}
        />

        <Route
          path="ai-coach"
          element={<AICoach />}
        />

        <Route
          path="profile"
          element={<Profile />}
        />
      </Route>

      {/* ==================================================
          ADMIN PANEL
      ================================================== */}

      <Route
        path="/admin"
        element={<AdminPanel />}
      >
        <Route
          index
          element={
            <Navigate
              to="/admin/dashboard"
              replace
            />
          }
        />

        <Route
          path="dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="users"
          element={<AdminUsers />}
        />

        <Route
          path="plans"
          element={<AdminPlans />}
        />

        <Route
          path="analytics"
          element={<AdminAnalytics />}
        />

        <Route
          path="moderation"
          element={<AdminModeration />}
        />

        <Route
          path="logs"
          element={<AdminLogs />}
        />
      </Route>

      {/* ==================================================
          FALLBACK
      ================================================== */}

      <Route
        path="*"
        element={
          <Navigate
            to="/dashboard"
            replace
          />
        }
      />

    </Routes>
  );
}

export default App;