import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  Divider,
  InputAdornment,
  IconButton,
} from "@mui/material";

import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] =
    useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setMessage("");
    setError("");

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (
      !formData.email.trim() ||
      !formData.password
    ) {
      setError(
        "Please enter your email and password."
      );
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email: formData.email
            .trim()
            .toLowerCase(),
          password: formData.password,
        }
      );

      const token = res.data.token;
      const user = res.data.user;

      if (!token || !user) {
        throw new Error(
          "Invalid login response from server."
        );
      }

      localStorage.setItem("token", token);

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      setMessage(
        "Login successful! Welcome to FitnessZone."
      );

      setTimeout(() => {
        if (
          String(user.role).toLowerCase() ===
          "admin"
        ) {
          navigate("/admin/dashboard", {
            replace: true,
          });
        } else {
          navigate("/dashboard", {
            replace: true,
          });
        }
      }, 500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Login failed. Please check your email and password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
        background:
          "linear-gradient(135deg, #052e16 0%, #14532d 45%, #22c55e 100%)",
      }}
    >
      <Paper
        elevation={10}
        sx={{
          width: "100%",
          maxWidth: 430,
          borderRadius: 4,
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            textAlign: "center",
            px: 4,
            pt: 4,
            pb: 3,
          }}
        >
          <Box
            sx={{
              width: 65,
              height: 65,
              mx: "auto",
              mb: 2,
              borderRadius: "18px",
              background:
                "linear-gradient(135deg, #22c55e, #16a34a)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              boxShadow:
                "0 8px 20px rgba(22,163,74,0.3)",
            }}
          >
            <FitnessCenterIcon
              sx={{ fontSize: 34 }}
            />
          </Box>

          <Typography
            variant="h4"
            fontWeight="800"
            sx={{ color: "#14532d" }}
          >
            FitnessZone
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 0.8 }}
          >
            AI Fitness Coach
          </Typography>
        </Box>

        <Divider />

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ p: 4 }}
        >
          <Typography
            variant="h6"
            fontWeight="700"
            sx={{ mb: 0.5 }}
          >
            Welcome Back 👋
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 3 }}
          >
            Sign in to continue your fitness journey.
          </Typography>

          <TextField
            fullWidth
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            margin="normal"
            autoComplete="email"
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon
                    sx={{ color: "#16a34a" }}
                  />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            label="Password"
            type={
              showPassword ? "text" : "password"
            }
            name="password"
            value={formData.password}
            onChange={handleChange}
            margin="normal"
            autoComplete="current-password"
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon
                    sx={{ color: "#16a34a" }}
                  />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        (previous) => !previous
                      )
                    }
                    disabled={loading}
                  >
                    {showPassword ? (
                      <VisibilityOffIcon />
                    ) : (
                      <VisibilityIcon />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
            startIcon={<FitnessCenterIcon />}
            sx={{
              mt: 3,
              py: 1.4,
              borderRadius: 2.5,
              fontSize: "1rem",
              fontWeight: 700,
              background:
                "linear-gradient(90deg, #16a34a, #22c55e)",
              "&:hover": {
                background:
                  "linear-gradient(90deg, #15803d, #16a34a)",
              },
            }}
          >
            {loading ? "Signing In..." : "Sign In"}
          </Button>

          {error && (
            <Alert
              severity="error"
              sx={{
                mt: 3,
                borderRadius: 2,
              }}
            >
              {error}
            </Alert>
          )}

          {message && (
            <Alert
              severity="success"
              sx={{
                mt: 3,
                borderRadius: 2,
              }}
            >
              {message}
            </Alert>
          )}

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              textAlign: "center",
              mt: 3,
            }}
          >
            Don't have an account?{" "}
            <Typography
              component={Link}
              to="/signup"
              sx={{
                color: "#16a34a",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Create Account
            </Typography>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default Login;