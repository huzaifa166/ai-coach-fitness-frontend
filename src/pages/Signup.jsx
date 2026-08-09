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
  MenuItem,
} from "@mui/material";

import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

const Signup = () => {
  const navigate = useNavigate();

  // ============================================
  // FORM DATA
  // ============================================

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "user",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  // ============================================
  // HANDLE INPUT
  // ============================================

  const handleChange = (e) => {
    setMessage("");
    setError("");

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ============================================
  // SIGNUP
  // ============================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    // Validation
    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill all fields.");
      return;
    }

    if (formData.password.length < 6) {
      setError(
        "Password must be at least 6 characters long."
      );
      return;
    }

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          fullName: formData.fullName.trim(),
          email: formData.email.trim().toLowerCase(),
          password: formData.password,

          // USER OR ADMIN
          role: formData.role,
        }
      );

      setMessage(
        res.data.message ||
          "Account created successfully!"
      );

      setFormData({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "user",
      });

      // Go to login
      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Signup failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // UI
  // ============================================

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
          maxWidth: 460,
          borderRadius: 4,
          overflow: "hidden",
        }}
      >
        {/* HEADER */}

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
            Start Your Fitness Journey
          </Typography>
        </Box>

        <Divider />

        {/* FORM */}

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
            Create Your Account 💪
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 3 }}
          >
            Join FitnessZone and start working toward
            your goals.
          </Typography>

          {/* FULL NAME */}

          <TextField
            fullWidth
            label="Full Name"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            margin="normal"
            autoComplete="name"
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon
                    sx={{ color: "#16a34a" }}
                  />
                </InputAdornment>
              ),
            }}
          />

          {/* EMAIL */}

          <TextField
            fullWidth
            type="email"
            label="Email Address"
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

          {/* ROLE */}

          <TextField
            fullWidth
            select
            label="Account Type"
            name="role"
            value={formData.role}
            onChange={handleChange}
            margin="normal"
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <AdminPanelSettingsIcon
                    sx={{ color: "#16a34a" }}
                  />
                </InputAdornment>
              ),
            }}
          >
            <MenuItem value="user">
              User
            </MenuItem>

            <MenuItem value="admin">
              Admin
            </MenuItem>
          </TextField>

          {/* PASSWORD */}

          <TextField
            fullWidth
            type={
              showPassword
                ? "text"
                : "password"
            }
            label="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            margin="normal"
            autoComplete="new-password"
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
                        (previous) =>
                          !previous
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

          {/* CONFIRM PASSWORD */}

          <TextField
            fullWidth
            type={
              showConfirmPassword
                ? "text"
                : "password"
            }
            label="Confirm Password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            margin="normal"
            autoComplete="new-password"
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
                      setShowConfirmPassword(
                        (previous) =>
                          !previous
                      )
                    }
                    disabled={loading}
                  >
                    {showConfirmPassword ? (
                      <VisibilityOffIcon />
                    ) : (
                      <VisibilityIcon />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {/* SUBMIT */}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
            startIcon={
              <FitnessCenterIcon />
            }
            sx={{
              mt: 3,
              py: 1.4,
              borderRadius: 2.5,
              fontWeight: 700,
              background:
                "linear-gradient(90deg, #16a34a, #22c55e)",

              "&:hover": {
                background:
                  "linear-gradient(90deg, #15803d, #16a34a)",
              },
            }}
          >
            {loading
              ? "Creating Account..."
              : "Create Account"}
          </Button>

          {/* ERROR */}

          {error && (
            <Alert
              severity="error"
              sx={{ mt: 3 }}
            >
              {error}
            </Alert>
          )}

          {/* SUCCESS */}

          {message && (
            <Alert
              severity="success"
              sx={{ mt: 3 }}
            >
              {message}
            </Alert>
          )}

          {/* LOGIN LINK */}

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              textAlign: "center",
              mt: 3,
            }}
          >
            Already have an account?{" "}

            <Typography
              component={Link}
              to="/login"
              sx={{
                color: "#16a34a",
                fontWeight: 700,
                textDecoration: "none",

                "&:hover": {
                  textDecoration: "underline",
                },
              }}
            >
              Sign In
            </Typography>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default Signup;
