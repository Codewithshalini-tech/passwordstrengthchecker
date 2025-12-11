import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  LinearProgress,
  AppBar,
  Toolbar,
  Card,
  CardContent,
  Grid,
  Button,
  Link,
} from "@mui/material";

export default function App() {
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState(0);
  const [msg, setMsg] = useState("");

  const checkStrength = (value) => {
    let s = 0;
    if (value.length > 5) s += 20;
    if (value.length > 8) s += 20;
    if (/[A-Z]/.test(value)) s += 20;
    if (/[0-9]/.test(value)) s += 20;
    if (/[^A-Za-z0-9]/.test(value)) s += 20;
    return s;
  };

  const handlePassword = (e) => {
    const val = e.target.value;
    setPassword(val);
    const s = checkStrength(val);
    setStrength(s);

    if (s < 40) setMsg("Weak Password ❌");
    else if (s < 80) setMsg("Good Password 🙂");
    else setMsg("Strong Password 🔥");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        background: `
          radial-gradient(circle at top left, rgba(0,120,255,0.35), transparent 60%),
          radial-gradient(circle at bottom right, rgba(0,50,150,0.45), transparent 70%),
          #0a0f24
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        overflowX: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ⭐ RESPONSIVE HEADER */}
      <AppBar
        position="static"
        sx={{
          width: "100vw",
          background: "rgba(0,0,0,0.55)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 4px 25px rgba(0,150,255,0.25)",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap", // 👈 wrap on small screens
            px: { xs: 2, sm: 4, md: 8 },
            py: 1.5,
          }}
        >
          {/* LEFT: Password Checker */}
          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              letterSpacing: "1px",
              cursor: "pointer",
              flexGrow: { xs: 1, sm: 0 }, // mobile take space
            }}
          >
            Password Checker
          </Typography>

          {/* RIGHT: Login */}
          <Box
            sx={{
              mt: { xs: 1, sm: 0 }, // small screen margin top
            }}
          >
            <Button
              variant="contained"
              sx={{
                background: "#2196f3",
                color: "white",
                px: 3,
                py: 0.8,
                fontWeight: "bold",
                borderRadius: "30px",
                textTransform: "none",
                "&:hover": { background: "#0d47a1" },
              }}
            >
              Login
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* MAIN CONTENT */}
      <Box
        sx={{
          width: "100vw",
          display: "flex",
          justifyContent: "center",
          mt: 6,
          mb: 5,
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: 520,
            mx: "auto",
            background: "rgba(255,255,255,0.1)",
            backdropFilter: "blur(10px)",
            p: 4,
            borderRadius: 4,
            boxShadow: "0 0 30px rgba(0,150,255,0.25)",
            border: "1px solid rgba(0,150,255,0.3)",
          }}
        >
          <Typography
            variant="h4"
            textAlign="center"
            mb={3}
            sx={{ color: "white", fontWeight: "bold" }}
          >
            Check Your Password Strength
          </Typography>

          <TextField
            fullWidth
            label="Enter Password"
            variant="filled"
            value={password}
            onChange={handlePassword}
            sx={{
              mb: 3,
              input: { color: "white" },
              label: { color: "#ddd" },
              "& .MuiFilledInput-root": {
                background: "rgba(255,255,255,0.08)",
              },
            }}
          />

          <LinearProgress
            variant="determinate"
            value={strength}
            sx={{
              height: 12,
              borderRadius: 3,
              background: "rgba(255,255,255,0.3)",
              "& .MuiLinearProgress-bar": {
                background:
                  strength < 40
                    ? "red"
                    : strength < 80
                    ? "orange"
                    : "limegreen",
              },
            }}
          />

          <Typography
            mt={2}
            textAlign="center"
            sx={{ color: "white", fontSize: "1.2rem" }}
          >
            {msg}
          </Typography>
        </Box>
      </Box>

      {/* CARDS */}
      <Box sx={{ width: "100vw", px: { xs: 2, md: 8 }, mb: 8 }}>
        <Grid
          container
          spacing={4}
          sx={{
            width: "100%",
            maxWidth: "1400px",
            mx: "auto",
            justifyContent: "center",
          }}
        >
          {[
            { title: "Security", desc: "Protect your accounts from hackers." },
            { title: "Privacy", desc: "Keep your personal data safe." },
            { title: "Control", desc: "Maintain control over your identity." },
          ].map((card) => (
            <Grid item xs={12} sm={6} md={4} key={card.title}>
              <Card
                sx={{
                  background: `
                    linear-gradient(135deg, rgba(15, 30, 60, 0.95), rgba(10, 20, 45, 0.95)),
                    radial-gradient(circle, rgba(0,140,255,0.4), transparent 60%)
                  `,
                  backgroundBlendMode: "overlay",
                  color: "white",
                  borderRadius: 4,
                  p: 4,
                  height: "100%",
                  textAlign: "center",
                  border: "1px solid rgba(0,150,255,0.3)",
                  boxShadow: "0 0 25px rgba(0,130,255,0.25)",
                  backdropFilter: "blur(8px)",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: "0 0 40px rgba(0,150,255,0.5)",
                  },
                }}
              >
                <CardContent sx={{ p: 0 }}>
                  <Typography variant="h5" gutterBottom>
                    {card.title}
                  </Typography>
                  <Typography sx={{ fontSize: "1.1rem" }}>
                    {card.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* FOOTER */}
      <Box
        sx={{
          width: "100vw",
          textAlign: "center",
          py: 3,
          mt: "auto",
          background: "rgba(0,0,0,0.6)",
        }}
      >
        <Typography sx={{ color: "white" }}>
          © 2025 Password Checker | All Rights Reserved
        </Typography>
        <Link href="#" underline="hover" sx={{ color: "#90caf9", mr: 2 }}>
          Privacy Policy
        </Link>
        <Link href="#" underline="hover" sx={{ color: "#90caf9" }}>
          Security
        </Link>
      </Box>
    </Box>
  );
}
