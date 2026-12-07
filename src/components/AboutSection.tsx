import {
  Box,
  Chip,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import GroupsIcon from "@mui/icons-material/Groups";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import { techStack, whyChooseUs } from "../data/landingData";
import { brandColors } from "../theme";

export default function AboutSection() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const workflowSteps = [
    {
      icon: <GroupsIcon sx={{ color: brandColors.saffron }} />,
      title: "01. Discover & Architect",
      description: "We align on goals, user flows, and a pragmatic tech roadmap.",
    },
    {
      icon: <LaptopMacIcon sx={{ color: isDark ? "#93C5FD" : brandColors.navy }} />,
      title: "02. Build in Sprints",
      description:
        "Clean TypeScript components, reviews, and weekly staging demos.",
    },
    {
      icon: <VerifiedUserIcon sx={{ color: isDark ? "#4ADE80" : brandColors.green }} />,
      title: "03. VAPT Audit & Hardening",
      description:
        "Every codebase follows OWASP & secure coding practices so your product clears VAPT audits with confidence.",
    },
    {
      icon: <RocketLaunchIcon sx={{ color: isDark ? "#93C5FD" : brandColors.navy }} />,
      title: "04. Launch & Support",
      description:
        "Smooth production rollout with monitoring and long-term care.",
    },
  ];

  return (
    <Box
      id="about"
      component="section"
      sx={{
        py: { xs: 8, md: 11 },
        bgcolor: isDark ? "#0B1120" : brandColors.surface,
        borderTop: "1px solid",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="lg">
        <Grid
          container
          spacing={{ xs: 5, md: 7 }}
          sx={{ alignItems: "center" }}
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={2.5} sx={{ alignItems: "flex-start" }}>
              <Chip
                label="Why Coding Works"
                size="small"
                sx={{
                  bgcolor: isDark
                    ? "rgba(34, 197, 94, 0.16)"
                    : brandColors.greenLight,
                  color: isDark ? "#86EFAC" : brandColors.green,
                  fontWeight: 700,
                }}
              />
              <Typography
                variant="h2"
                sx={{ fontSize: { xs: "1.85rem", md: "2.4rem" } }}
              >
                Practical Engineering Meets Modern Craft
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ lineHeight: 1.75, textAlign: "justify" }}
              >
                We believe software should be reliable, fast, and easy to
                evolve. At Coding Works, we pair strong architectural
                fundamentals with crisp UI execution so products feel effortless
                for users and teams alike.
              </Typography>

              <Stack spacing={1.5} sx={{ pt: 1 }}>
                {whyChooseUs.map((point) => (
                  <Stack
                    key={point}
                    direction="row"
                    spacing={1.5}
                    sx={{ alignItems: "flex-start" }}
                  >
                    <CheckCircleOutlinedIcon
                      sx={{
                        color: isDark ? "#4ADE80" : brandColors.green,
                        fontSize: 22,
                        mt: 0.2,
                        flexShrink: 0,
                      }}
                    />
                    <Typography
                      variant="body2"
                      color="text.primary"
                      sx={{ lineHeight: 1.6 }}
                    >
                      {point}
                    </Typography>
                  </Stack>
                ))}
              </Stack>

              <Box sx={{ pt: 1 }}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 700, mb: 1.25 }}
                >
                  Core Technologies / Tech Stack We Work With
                </Typography>

                <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
                  {techStack.map((tech) => (
                    <Chip
                      key={tech}
                      label={tech}
                      variant="outlined"
                      size="small"
                      sx={{
                        bgcolor: "background.paper",
                        borderColor: isDark
                          ? "rgba(148, 163, 184, 0.24)"
                          : "rgba(11, 19, 107, 0.16)",
                        color: isDark ? "#93C5FD" : brandColors.navy,
                        fontWeight: 600,
                      }}
                    />
                  ))}
                </Stack>
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={2.5}>
              {workflowSteps.map((step) => (
                <Paper
                  key={step.title}
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: 3.5,
                    border: "1px solid",
                    borderColor: "divider",
                    bgcolor: "background.paper",
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={2.25}
                    sx={{ alignItems: "flex-start" }}
                  >
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: 2.5,
                        bgcolor: isDark
                          ? "rgba(255, 255, 255, 0.04)"
                          : brandColors.surface,
                        border: "1px solid",
                        borderColor: "divider",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {step.icon}
                    </Box>
                    <Box>
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        sx={{ fontWeight: 700 }}
                      >
                        {step.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ lineHeight: 1.6 }}
                      >
                        {step.description}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
