import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import BoltIcon from "@mui/icons-material/Bolt";
import TerminalIcon from "@mui/icons-material/Terminal";
import { heroStats } from "../data/landingData";
import { brandColors } from "../theme";

const codeSnippetLines = [
  { num: "01", text: "const codingWorks = defineStudio({", color: "#93C5FD" },
  {
    num: "02",
    text: "  mission: 'Craft reliable software & talent',",
    color: "#E2E8F0",
  },
  {
    num: "03",
    text: "  stack: ['Frontend Development', 'Cloud services','Backend Engineering','Database management','Devops services'],",
    color: "#FDBA74",
  },
  { num: "04", text: '  quality: "Production-Ready",', color: "#86EFAC" },
  { num: "05", text: "});", color: "#93C5FD" },
  {
    num: "06",
    text: 'await codingWorks.ship({ speed: "fast" });',
    color: "#FDE047",
  },
];

export default function HeroSection() {
  return (
    <Box
      id="home"
      component="section"
      sx={(theme) => ({
        position: "relative",
        overflow: "hidden",
        pt: { xs: 7, md: 11 },
        pb: { xs: 8, md: 12 },
        background:
          theme.palette.mode === "dark"
            ? "radial-gradient(circle at 12% 18%, rgba(243, 139, 32, 0.12), transparent 38%), radial-gradient(circle at 88% 22%, rgba(34, 197, 94, 0.10), transparent 36%), linear-gradient(180deg, #060A14 0%, #0B1120 100%)"
            : "radial-gradient(circle at 12% 18%, rgba(243, 139, 32, 0.10), transparent 36%), radial-gradient(circle at 88% 22%, rgba(19, 120, 6, 0.09), transparent 34%), linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)",
      })}
    >
      <Container maxWidth="lg">
        <Grid
          container
          spacing={{ xs: 5, md: 6 }}
          sx={{ alignItems: "center" }}
        >
          <Grid size={{ xs: 12, md: 6.5 }}>
            <Stack spacing={3} sx={{ alignItems: "flex-start" }}>
              <Chip
                icon={
                  <BoltIcon
                    sx={{ color: `${brandColors.saffron} !important` }}
                  />
                }
                label="Engineering Studio & Developer Learning Hub"
                sx={(theme) => ({
                  bgcolor:
                    theme.palette.mode === "dark"
                      ? "rgba(243, 139, 32, 0.14)"
                      : brandColors.saffronLight,
                  color:
                    theme.palette.mode === "dark"
                      ? "#FDBA74"
                      : brandColors.navy,
                  fontWeight: 700,
                  border: "1px solid rgba(243, 139, 32, 0.28)",
                  px: 0.75,
                })}
              />

              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: "2.35rem", sm: "3rem", md: "3.5rem" },
                  // color: "text.primary",
                }}
              >
                Where Clean Code{" "}
                <Box
                  component="span"
                  sx={(theme) => ({
                    color:
                      theme.palette.mode === "dark"
                        ? "#93C5FD"
                        : brandColors.navy,
                  })}
                >
                  Builds Real{" "}
                </Box>
                <Box
                  component="span"
                  sx={{
                    background: `linear-gradient(90deg, ${brandColors.saffron}, ${brandColors.green})`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Impact.
                </Box>
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: "1rem", md: "1.125rem" },
                  color: "text.secondary",
                  lineHeight: 1.7,
                  maxWidth: 560,
                  textAlign: "justify",
                }}
              >
                Coding Works helps startups, teams, and learners turn ideas into
                scalable web products — combining modern full-stack engineering
                with practical, hands-on mentorship.
              </Typography>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{ width: { xs: "100%", sm: "auto" } }}
              >
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  href="#contact"
                  endIcon={<ArrowForwardIcon />}
                  sx={{ py: 1.5, px: 3 }}
                >
                  Build With Us
                </Button>

                <Button
                  variant="outlined"
                  color="primary"
                  size="large"
                  href="#services"
                  sx={{
                    py: 1.5,
                    px: 3,
                    borderWidth: 1.5,
                    "&:hover": { borderWidth: 1.5, boxShadow: "none" },
                  }}
                >
                  Explore Services
                </Button>
              </Stack>

              <Grid container spacing={3} sx={{ pt: 2, width: "100%" }}>
                {heroStats.map((stat) => (
                  <Grid key={stat.label} size={{ xs: 4 }}>
                    <Typography
                      variant="h5"
                      sx={(theme) => ({
                        color:
                          theme.palette.mode === "dark"
                            ? "#93C5FD"
                            : brandColors.navy,
                        fontWeight: 800,
                        fontSize: { xs: "1.35rem", sm: "1.6rem" },
                      })}
                    >
                      {stat.value}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ fontWeight: 500 }}
                    >
                      {stat.label}
                    </Typography>
                  </Grid>
                ))}
              </Grid>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 5.5 }}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 4,
                bgcolor: "#0B1120",
                color: "#E2E8F0",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                boxShadow: "0 24px 50px rgba(11, 19, 107, 0.18)",
              }}
            >
              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  pb: 2,
                  mb: 2.5,
                  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              >
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{ alignItems: "center" }}
                >
                  <Box
                    sx={{
                      width: 11,
                      height: 11,
                      borderRadius: "50%",
                      bgcolor: "#F38B20",
                    }}
                  />
                  <Box
                    sx={{
                      width: 11,
                      height: 11,
                      borderRadius: "50%",
                      bgcolor: "#FFFFFF",
                    }}
                  />
                  <Box
                    sx={{
                      width: 11,
                      height: 11,
                      borderRadius: "50%",
                      bgcolor: "#22C55E",
                    }}
                  />
                  <Typography
                    variant="caption"
                    sx={{
                      ml: 1.5,
                      color: "#94A3B8",
                      fontFamily: '"JetBrains Mono", monospace',
                    }}
                  >
                    coding-works.ts
                  </Typography>
                </Stack>

                <TerminalIcon sx={{ fontSize: 18, color: "#94A3B8", mx: 1 }} />
              </Stack>

              <Stack
                spacing={1.1}
                sx={{
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: "0.84rem",
                }}
              >
                {codeSnippetLines.map((line) => (
                  <Stack key={line.num} direction="row" spacing={2}>
                    <Typography
                      component="span"
                      sx={{
                        color: "#475569",
                        fontFamily: "inherit",
                        fontSize: "inherit",
                        userSelect: "none",
                      }}
                    >
                      {line.num}
                    </Typography>
                    <Typography
                      component="span"
                      sx={{
                        color: line.color,
                        fontFamily: "inherit",
                        fontSize: "inherit",
                        wordBreak: "break-word",
                      }}
                    >
                      {line.text}
                    </Typography>
                  </Stack>
                ))}
              </Stack>

              <Paper
                elevation={0}
                sx={{
                  mt: 3,
                  p: 2,
                  borderRadius: 3,
                  bgcolor: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              >
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "center" }}
                >
                  <Box
                    component="img"
                    src="/cw.jpeg"
                    alt="Coding Works emblem"
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: "50%",
                      bgcolor: "#FFFFFF",
                      p: 0.25,
                      objectFit: "cover",
                    }}
                  />
                  <Box>
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 700, color: "#FFFFFF" }}
                    >
                      Coding Works Studio
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: "#CBD5E1", display: "block" }}
                    >
                      Web Engineering • Cloud Systems
                    </Typography>
                  </Box>
                </Stack>
              </Paper>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
