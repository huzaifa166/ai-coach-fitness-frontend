import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  Avatar,
  Button,
  Chip,
  CircularProgress,
  Alert,
} from "@mui/material";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import MonitorWeightIcon from "@mui/icons-material/MonitorWeight";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import BedtimeIcon from "@mui/icons-material/Bedtime";

const API_URL = "http://localhost:5000";

export default function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    fullName: "Fitness User",
  });

  const [fitnessProfile, setFitnessProfile] =
    useState(null);

  const [dailyProgress, setDailyProgress] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const controller =
      new AbortController();

    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 10000);

    const fetchDashboardData =
      async () => {
        try {
          setLoading(true);
          setError("");

          // USER
          const storedUser =
            localStorage.getItem("user");

          if (storedUser) {
            try {
              const parsedUser =
                JSON.parse(storedUser);

              if (!cancelled) {
                setUser(parsedUser);
              }
            } catch {
              console.error(
                "Invalid user data"
              );
            }
          }

          // TOKEN
          const token =
            localStorage.getItem("token");

          if (!token) {
            navigate("/login", {
              replace: true,
            });
            return;
          }

          // FITNESS PROFILE
          const profileResponse =
            await fetch(
              `${API_URL}/api/fitness/profile`,
              {
                method: "GET",
                headers: {
                  Authorization: `Bearer ${token}`,
                  Accept:
                    "application/json",
                },
                signal:
                  controller.signal,
              }
            );

          let profileData = {};

          try {
            profileData =
              await profileResponse.json();
          } catch {
            profileData = {};
          }

          console.log(
            "PROFILE STATUS:",
            profileResponse.status
          );

          console.log(
            "PROFILE DATA:",
            profileData
          );

          if (
            profileResponse.status === 401
          ) {
            localStorage.removeItem(
              "token"
            );

            localStorage.removeItem(
              "user"
            );

            navigate("/login", {
              replace: true,
            });

            return;
          }

          if (
            profileResponse.status === 404
          ) {
            if (!cancelled) {
              setFitnessProfile(null);
            }

            return;
          }

          if (!profileResponse.ok) {
            throw new Error(
              profileData.message ||
                "Failed to load fitness profile."
            );
          }

          if (!cancelled) {
            setFitnessProfile(
              profileData.profile ||
                null
            );
          }

          // TODAY'S PROGRESS
          const progressResponse =
            await fetch(
              `${API_URL}/api/progress/today`,
              {
                method: "GET",
                headers: {
                  Authorization: `Bearer ${token}`,
                  Accept:
                    "application/json",
                },
                signal:
                  controller.signal,
              }
            );

          let progressData = {};

          try {
            progressData =
              await progressResponse.json();
          } catch {
            progressData = {};
          }

          console.log(
            "PROGRESS STATUS:",
            progressResponse.status
          );

          console.log(
            "PROGRESS DATA:",
            progressData
          );

          if (
            progressResponse.status === 401
          ) {
            localStorage.removeItem(
              "token"
            );

            localStorage.removeItem(
              "user"
            );

            navigate("/login", {
              replace: true,
            });

            return;
          }

          if (
            progressResponse.status === 404
          ) {
            if (!cancelled) {
              setDailyProgress(null);
            }
          } else if (
            !progressResponse.ok
          ) {
            throw new Error(
              progressData.message ||
                "Failed to load daily progress."
            );
          } else if (!cancelled) {
            setDailyProgress(
              progressData.progress ||
                null
            );
          }
        } catch (err) {
          if (
            err.name === "AbortError"
          ) {
            return;
          }

          console.error(
            "DASHBOARD ERROR:",
            err
          );

          if (!cancelled) {
            setError(
              err.message ||
                "Failed to load dashboard."
            );
          }
        } finally {
          clearTimeout(timeoutId);

          if (!cancelled) {
            setLoading(false);
          }
        }
      };

    fetchDashboardData();

    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, [navigate]);

  // LOADING
  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
        }}
      >
        <CircularProgress
          sx={{ color: "#16a34a" }}
        />

        <Typography>
          Loading your FitnessZone
          dashboard...
        </Typography>
      </Box>
    );
  }

  // ERROR
  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert
          severity="error"
          sx={{
            borderRadius: 3,
            mb: 3,
          }}
        >
          {error}
        </Alert>

        <Button
          variant="contained"
          onClick={() =>
            window.location.reload()
          }
          sx={{
            bgcolor: "#16a34a",
            "&:hover": {
              bgcolor: "#15803d",
            },
          }}
        >
          Try Again
        </Button>
      </Box>
    );
  }

  // NO PROFILE
  if (!fitnessProfile) {
    return (
      <Box sx={{ pb: 5 }}>
        <Box
          sx={{
            p: 4,
            borderRadius: 4,
            background:
              "linear-gradient(135deg, #14532d 0%, #166534 50%, #22c55e 100%)",
            color: "white",
            mb: 4,
          }}
        >
          <Typography
            variant="h4"
            fontWeight="700"
          >
            Welcome,{" "}
            {user.fullName ||
              "Fitness User"}! 👋
          </Typography>

          <Typography sx={{ mt: 1 }}>
            Let's set up your fitness
            profile first.
          </Typography>
        </Box>

        <Card
          sx={{
            borderRadius: 3,
            textAlign: "center",
            p: 4,
          }}
        >
          <FitnessCenterIcon
            sx={{
              fontSize: 60,
              color: "#16a34a",
              mb: 2,
            }}
          />

          <Typography
            variant="h5"
            fontWeight="700"
            sx={{ mb: 1 }}
          >
            Complete Your Fitness Profile
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ mb: 3 }}
          >
            Add your height, weight, goal
            and activity level so
            FitnessZone can personalize
            your dashboard.
          </Typography>

          <Button
            variant="contained"
            onClick={() =>
              navigate(
                "/fitness-profile"
              )
            }
            sx={{
              bgcolor: "#16a34a",
              borderRadius: 2,
              px: 4,
              py: 1.3,
              "&:hover": {
                bgcolor: "#15803d",
              },
            }}
          >
            Set Up Fitness Profile
          </Button>
        </Card>
      </Box>
    );
  }

  const currentWeight =
    fitnessProfile.currentWeight || 0;

  const targetWeight =
    fitnessProfile.targetWeight || 0;

  const todayWeight =
    dailyProgress?.weight ||
    currentWeight;

  const caloriesConsumed =
    dailyProgress?.caloriesConsumed ||
    0;

  const waterGlasses =
    dailyProgress?.waterGlasses || 0;

  const workoutMinutes =
    dailyProgress?.workoutMinutes || 0;

  const sleepHours =
    dailyProgress?.sleepHours || 0;

  const workoutCompleted =
    dailyProgress?.workoutCompleted ||
    false;

  const dailyCaloriesGoal = 1850;
  const waterGoal = 8;
  const workoutGoal = 60;
  const sleepGoal = 8;

  const caloriesProgress =
    Math.min(
      100,
      (caloriesConsumed /
        dailyCaloriesGoal) *
        100
    );

  const waterProgress =
    Math.min(
      100,
      (waterGlasses / waterGoal) *
        100
    );

  const workoutProgress =
    Math.min(
      100,
      (workoutMinutes /
        workoutGoal) *
        100
    );

  const sleepProgress =
    Math.min(
      100,
      (sleepHours / sleepGoal) *
        100
    );

  const formatText = (value) => {
    if (!value) return "Not set";

    return String(value)
      .replaceAll("_", " ")
      .replace(
        /\b\w/g,
        (char) =>
          char.toUpperCase()
      );
  };

  const stats = [
    {
      title: "Current Weight",
      value: `${todayWeight} kg`,
      icon: (
        <MonitorWeightIcon />
      ),
      color: "#22c55e",
      subtitle:
        targetWeight > 0
          ? `Target: ${targetWeight} kg`
          : "No target set",
    },
    {
      title: "Today's Calories",
      value: `${caloriesConsumed}`,
      icon: (
        <LocalFireDepartmentIcon />
      ),
      color: "#f97316",
      subtitle: `${Math.round(
        caloriesProgress
      )}% of daily goal`,
    },
    {
      title: "Workout",
      value: `${workoutMinutes} min`,
      icon: (
        <FitnessCenterIcon />
      ),
      color: "#8b5cf6",
      subtitle: workoutCompleted
        ? "Completed today"
        : `${Math.max(
            0,
            workoutGoal -
              workoutMinutes
          )} min remaining`,
    },
    {
      title: "Sleep",
      value: `${sleepHours} hrs`,
      icon: <BedtimeIcon />,
      color: "#3b82f6",
      subtitle: `${Math.round(
        sleepProgress
      )}% of sleep goal`,
    },
  ];

  return (
    <Box sx={{ pb: 5 }}>
      {/* WELCOME */}
      <Box
        sx={{
          mb: 5,
          p: {
            xs: 3,
            md: 4,
          },
          borderRadius: 4,
          background:
            "linear-gradient(135deg, #14532d 0%, #166534 50%, #22c55e 100%)",
          color: "white",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 3,
          }}
        >
          <Avatar
            sx={{
              width: 70,
              height: 70,
              bgcolor:
                "rgba(255,255,255,0.2)",
              fontSize: "1.8rem",
              fontWeight: 700,
            }}
          >
            {user.fullName
              ?.charAt(0)
              ?.toUpperCase()}
          </Avatar>

          <Box>
            <Typography
              variant="h4"
              fontWeight="700"
              sx={{
                fontSize: {
                  xs: "1.7rem",
                  md: "2.2rem",
                },
              }}
            >
              Good morning,{" "}
              {user.fullName ||
                "Fitness User"}! 👋
            </Typography>

            <Typography sx={{ mt: 0.8 }}>
              Ready to become a healthier
              version of yourself?
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* STATS */}
      <Grid
        container
        spacing={3}
        sx={{ mb: 4 }}
      >
        {stats.map(
          (stat, index) => (
            <Grid
              key={index}
              size={{
                xs: 12,
                sm: 6,
                md: 3,
              }}
            >
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  boxShadow:
                    "0 8px 25px rgba(0,0,0,0.07)",
                  transition:
                    "all 0.3s ease",
                  "&:hover": {
                    transform:
                      "translateY(-5px)",
                    boxShadow:
                      "0 12px 30px rgba(0,0,0,0.12)",
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent:
                        "space-between",
                      alignItems:
                        "flex-start",
                    }}
                  >
                    <Box>
                      <Typography
                        variant="h6"
                        fontWeight="700"
                        sx={{
                          color:
                            stat.color,
                        }}
                      >
                        {stat.value}
                      </Typography>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 1 }}
                      >
                        {stat.title}
                      </Typography>
                    </Box>

                    <Avatar
                      sx={{
                        bgcolor: `${stat.color}18`,
                        color:
                          stat.color,
                        width: 45,
                        height: 45,
                      }}
                    >
                      {stat.icon}
                    </Avatar>
                  </Box>

                  <Typography
                    variant="body2"
                    sx={{
                      color:
                        stat.color,
                      mt: 2,
                      fontWeight: 600,
                    }}
                  >
                    {stat.subtitle}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          )
        )}
      </Grid>

      {/* PROGRESS + ACTIONS */}
      <Grid
        container
        spacing={3}
        sx={{ mb: 4 }}
      >
        <Grid
          size={{
            xs: 12,
            md: 7,
          }}
        >
          <Card
            sx={{
              borderRadius: 3,
              height: "100%",
              boxShadow:
                "0 8px 25px rgba(0,0,0,0.07)",
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography
                variant="h6"
                fontWeight="700"
              >
                Today's Progress
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 3 }}
              >
                Keep going! You're doing
                great today.
              </Typography>

              {/* WATER */}
              <Box sx={{ mb: 3 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    mb: 1,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems:
                        "center",
                      gap: 1,
                    }}
                  >
                    <WaterDropIcon
                      sx={{
                        color:
                          "#3b82f6",
                      }}
                    />

                    <Typography fontWeight="600">
                      Water
                    </Typography>
                  </Box>

                  <Typography color="text.secondary">
                    {waterGlasses} /{" "}
                    {waterGoal} glasses
                  </Typography>
                </Box>

                <LinearProgress
                  variant="determinate"
                  value={
                    waterProgress
                  }
                  sx={{
                    height: 9,
                    borderRadius: 5,
                    bgcolor:
                      "#e5e7eb",
                    "& .MuiLinearProgress-bar":
                      {
                        bgcolor:
                          "#3b82f6",
                      },
                  }}
                />
              </Box>

              {/* WORKOUT */}
              <Box sx={{ mb: 3 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    mb: 1,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems:
                        "center",
                      gap: 1,
                    }}
                  >
                    <FitnessCenterIcon
                      sx={{
                        color:
                          "#8b5cf6",
                      }}
                    />

                    <Typography fontWeight="600">
                      Workout
                    </Typography>
                  </Box>

                  <Typography color="text.secondary">
                    {workoutMinutes} /{" "}
                    {workoutGoal} min
                  </Typography>
                </Box>

                <LinearProgress
                  variant="determinate"
                  value={
                    workoutProgress
                  }
                  sx={{
                    height: 9,
                    borderRadius: 5,
                    bgcolor:
                      "#e5e7eb",
                    "& .MuiLinearProgress-bar":
                      {
                        bgcolor:
                          "#8b5cf6",
                      },
                  }}
                />
              </Box>

              {/* CALORIES */}
              <Box sx={{ mb: 3 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    mb: 1,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems:
                        "center",
                      gap: 1,
                    }}
                  >
                    <RestaurantIcon
                      sx={{
                        color:
                          "#f97316",
                      }}
                    />

                    <Typography fontWeight="600">
                      Calories
                    </Typography>
                  </Box>

                  <Typography color="text.secondary">
                    {caloriesConsumed} /{" "}
                    {dailyCaloriesGoal}{" "}
                    kcal
                  </Typography>
                </Box>

                <LinearProgress
                  variant="determinate"
                  value={
                    caloriesProgress
                  }
                  sx={{
                    height: 9,
                    borderRadius: 5,
                    bgcolor:
                      "#e5e7eb",
                    "& .MuiLinearProgress-bar":
                      {
                        bgcolor:
                          "#f97316",
                      },
                  }}
                />
              </Box>

              {/* SLEEP */}
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    mb: 1,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems:
                        "center",
                      gap: 1,
                    }}
                  >
                    <BedtimeIcon
                      sx={{
                        color:
                          "#3b82f6",
                      }}
                    />

                    <Typography fontWeight="600">
                      Sleep
                    </Typography>
                  </Box>

                  <Typography color="text.secondary">
                    {sleepHours} /{" "}
                    {sleepGoal} hours
                  </Typography>
                </Box>

                <LinearProgress
                  variant="determinate"
                  value={
                    sleepProgress
                  }
                  sx={{
                    height: 9,
                    borderRadius: 5,
                    bgcolor:
                      "#e5e7eb",
                    "& .MuiLinearProgress-bar":
                      {
                        bgcolor:
                          "#3b82f6",
                      },
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* QUICK ACTIONS */}
        <Grid
          size={{
            xs: 12,
            md: 5,
          }}
        >
          <Card
            sx={{
              borderRadius: 3,
              height: "100%",
              boxShadow:
                "0 8px 25px rgba(0,0,0,0.07)",
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography
                variant="h6"
                fontWeight="700"
              >
                Quick Actions
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 3 }}
              >
                Manage your fitness
                journey
              </Typography>

              <Button
                fullWidth
                variant="contained"
                startIcon={
                  <FitnessCenterIcon />
                }
                onClick={() =>
                  navigate("/workout")
                }
                sx={{
                  mb: 1.5,
                  py: 1.3,
                  borderRadius: 2,
                  bgcolor: "#16a34a",
                  "&:hover": {
                    bgcolor:
                      "#15803d",
                  },
                }}
              >
                Start Workout
              </Button>

              <Button
                fullWidth
                variant="outlined"
                startIcon={
                  <RestaurantIcon />
                }
                onClick={() =>
                  navigate("/diet")
                }
                sx={{
                  mb: 1.5,
                  py: 1.3,
                  borderRadius: 2,
                  color: "#16a34a",
                  borderColor:
                    "#16a34a",
                }}
              >
                View Diet Plan
              </Button>

              <Button
                fullWidth
                variant="outlined"
                startIcon={
                  <MonitorWeightIcon />
                }
                onClick={() =>
                  navigate(
                    "/fitness-profile"
                  )
                }
                sx={{
                  py: 1.3,
                  borderRadius: 2,
                  color: "#16a34a",
                  borderColor:
                    "#16a34a",
                }}
              >
                Update Fitness Profile
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* FITNESS GOAL */}
      <Card
        sx={{
          borderRadius: 3,
          boxShadow:
            "0 8px 25px rgba(0,0,0,0.07)",
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent:
                "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Box>
              <Typography
                variant="h6"
                fontWeight="700"
              >
                Your Fitness Goal
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                Your current FitnessZone
                goal
              </Typography>
            </Box>

            <Chip
              label="Active"
              sx={{
                bgcolor: "#dcfce7",
                color: "#166534",
                fontWeight: 600,
              }}
            />
          </Box>

          <Grid container spacing={2}>
            <Grid
              size={{
                xs: 12,
                sm: 4,
              }}
            >
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor: "#f0fdf4",
                }}
              >
                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  Goal
                </Typography>

                <Typography
                  fontWeight="700"
                  sx={{
                    mt: 0.5,
                    textTransform:
                      "capitalize",
                  }}
                >
                  {formatText(
                    fitnessProfile.fitnessGoal
                  )}
                </Typography>
              </Box>
            </Grid>

            <Grid
              size={{
                xs: 12,
                sm: 4,
              }}
            >
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor: "#fff7ed",
                }}
              >
                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  Current Weight
                </Typography>

                <Typography
                  fontWeight="700"
                  sx={{ mt: 0.5 }}
                >
                  {todayWeight} kg
                </Typography>
              </Box>
            </Grid>

            <Grid
              size={{
                xs: 12,
                sm: 4,
              }}
            >
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor: "#eff6ff",
                }}
              >
                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  Target Weight
                </Typography>

                <Typography
                  fontWeight="700"
                  sx={{ mt: 0.5 }}
                >
                  {targetWeight} kg
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}