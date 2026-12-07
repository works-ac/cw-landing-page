import type { ReactElement } from "react";
import {
  Box,
  Card,
  CardActions,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import WorkOutlinedIcon from "@mui/icons-material/WorkOutlined";
import { projects, type ProjectItem } from "../data/landingData";
import { brandColors } from "../theme";
import { GitHub } from "@mui/icons-material";

const projectIconMap: Record<string, ReactElement> = {
  "job-notifier": <WorkOutlinedIcon fontSize="medium" />,
  "expense-tracker": <AccountBalanceWalletIcon fontSize="medium" />,
  conversation: <ForumOutlinedIcon fontSize="medium" />,
};

function getProjectAccent(
  accentColor: ProjectItem["accentColor"],
  isDark: boolean,
) {
  if (accentColor === "saffron") {
    return {
      bg: isDark ? "rgba(243, 139, 32, 0.16)" : brandColors.saffronLight,
      color: isDark ? "#FDBA74" : "#C26100",
      border: "rgba(243, 139, 32, 0.32)",
    };
  }
  if (accentColor === "green") {
    return {
      bg: isDark ? "rgba(34, 197, 94, 0.16)" : brandColors.greenLight,
      color: isDark ? "#86EFAC" : brandColors.green,
      border: isDark ? "rgba(34, 197, 94, 0.32)" : "rgba(19, 120, 6, 0.22)",
    };
  }

  return {
    bg: isDark ? "rgba(59, 130, 246, 0.16)" : "rgba(11, 19, 107, 0.08)",
    color: isDark ? "#93C5FD" : brandColors.navy,
    border: isDark ? "rgba(59, 130, 246, 0.34)" : "rgba(11, 19, 107, 0.18)",
  };
}

export default function ProjectsSection() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      id="projects"
      component="section"
      sx={{
        py: { xs: 8, md: 11 },
        bgcolor: "background.default",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="lg">
        <Stack
          spacing={1.5}
          sx={{ alignItems: "center", textAlign: "center", mb: 6 }}
        >
          <Chip
            label="Projects"
            size="small"
            sx={{
              bgcolor: isDark
                ? "rgba(243, 139, 32, 0.16)"
                : brandColors.saffronLight,
              color: isDark ? "#FDBA74" : "#C26100",
              fontWeight: 700,
            }}
          />
          <Typography
            variant="h2"
            sx={{ fontSize: { xs: "1.85rem", md: "2.5rem" } }}
          >
            Live Products Built &amp; Shipped
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 640 }}
          >
            Real-world web applications built with clean architecture, secure
            authentication, and practical user workflows.
          </Typography>
        </Stack>

        <Grid container spacing={3.5}>
          {projects.map((project) => {
            const accent = getProjectAccent(project.accentColor, isDark);

            return (
              <Grid key={project.id} size={{ xs: 12, md: 6 }}>
                <Card
                  elevation={0}
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: isDark
                        ? "0 16px 36px rgba(0, 0, 0, 0.48)"
                        : "0 16px 36px rgba(11, 19, 107, 0.09)",
                    },
                  }}
                >
                  <CardContent sx={{ p: { xs: 3, md: 3.5 }, flexGrow: 1 }}>
                    <Stack
                      direction="row"
                      sx={{
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 2.5,
                      }}
                    >
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: 2.5,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          bgcolor: accent.bg,
                          color: accent.color,
                        }}
                      >
                        {projectIconMap[project.id] ?? <WorkOutlinedIcon />}
                      </Box>

                      <Chip
                        label={project.category}
                        size="small"
                        sx={{
                          bgcolor: accent.bg,
                          color: accent.color,
                          border: `1px solid ${accent.border}`,
                          fontWeight: 600,
                        }}
                      />
                    </Stack>

                    <Typography
                      variant="h5"
                      gutterBottom
                      sx={{ fontWeight: 800 }}
                    >
                      {project.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ lineHeight: 1.7, mb: 3 }}
                    >
                      {project.description}
                    </Typography>

                    <Grid container spacing={1.5} sx={{ mb: 3 }}>
                      {project.metrics.map((metric) => (
                        <Grid key={metric.label} size={{ xs: 6 }}>
                          <Paper
                            elevation={0}
                            sx={{
                              p: 1.5,
                              borderRadius: 2.5,
                              bgcolor: isDark
                                ? "rgba(255, 255, 255, 0.03)"
                                : brandColors.surface,
                              border: "1px solid",
                              borderColor: "divider",
                            }}
                          >
                            <Typography
                              variant="subtitle1"
                              sx={{
                                fontWeight: 800,
                                color: accent.color,
                                lineHeight: 1.2,
                              }}
                            >
                              {metric.value}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontWeight: 500 }}
                            >
                              {metric.label}
                            </Typography>
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>

                    <Typography
                      variant="body1"
                      sx={{
                        my: 1,
                        textTransform: "uppercase",
                        fontWeight: 700,
                        textDecoration: "underline",
                        textDecorationStyle: "wavy",
                        textUnderlineOffset: "4px",
                      }}
                      color="primary"
                    >
                      Key Features
                    </Typography>

                    <Stack spacing={1}>
                      {project.features.map((feature) => (
                        <Stack
                          key={feature}
                          direction="row"
                          spacing={1.25}
                          sx={{ alignItems: "center" }}
                        >
                          <CheckCircleOutlinedIcon
                            sx={{
                              fontSize: 18,
                              color: isDark ? "#4ADE80" : brandColors.green,
                              flexShrink: 0,
                            }}
                          />
                          <Typography
                            variant="body2"
                            color="text.primary"
                            sx={{ fontWeight: 500 }}
                          >
                            {feature}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>

                    <Typography
                      variant="body1"
                      sx={{
                        my: 1,
                        textTransform: "uppercase",
                        fontWeight: 700,
                        textDecoration: "underline",
                        textDecorationStyle: "wavy",
                        textUnderlineOffset: "4px",
                      }}
                      color="primary"
                    >
                      Tech Stack
                    </Typography>

                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{
                        flexWrap: "wrap",
                        gap: 1,
                        mt: 1,
                        p: 1,
                      }}
                    >
                      {project?.techStack?.map((stack) => (
                        <Chip
                          key={stack}
                          label={stack}
                          size="small"
                          sx={{
                            bgcolor: accent.bg,
                            color: accent.color,
                            border: `1px solid ${accent.border}`,
                            fontWeight: 600,
                            borderRadius: "5px",
                          }}
                        />
                      ))}
                    </Stack>
                  </CardContent>

                  <Divider />

                  <CardActions
                    sx={{
                      px: { xs: 3, md: 3.5 },
                      py: 2,
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ fontFamily: '"JetBrains Mono", monospace' }}
                    >
                      {project.liveUrl
                        ? project.liveUrl.replace(/^https?:\/\//, "")
                        : "Internal Local Network"}
                    </Typography>

                    <Stack direction="row" spacing={1}>
                      {project.liveUrl && (
                        <Tooltip
                          title="View live preview"
                          placement="top"
                          arrow
                        >
                          <IconButton
                            LinkComponent="a"
                            rel="noopener noreferrer"
                            href={project.liveUrl}
                            color="primary"
                            target="_blank"
                          >
                            <OpenInNewIcon />
                          </IconButton>
                        </Tooltip>
                      )}

                      {project.codeLink && (
                        <Tooltip title="View source code" placement="top" arrow>
                          <IconButton
                            LinkComponent="a"
                            rel="noopener noreferrer"
                            href={project.codeLink}
                            color="success"
                            target="_blank"
                          >
                            <GitHub />
                          </IconButton>
                        </Tooltip>
                      )}
                    </Stack>
                  </CardActions>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
