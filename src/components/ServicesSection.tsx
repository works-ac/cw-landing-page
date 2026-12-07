import type { ReactElement } from "react";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";
import CloudDoneIcon from "@mui/icons-material/CloudDone";
import SchoolIcon from "@mui/icons-material/School";
import DevicesIcon from "@mui/icons-material/Devices";
import { services, type ServiceItem } from "../data/landingData";
import { brandColors } from "../theme";

const serviceIconMap: Record<string, ReactElement> = {
  "web-engineering": <CodeIcon fontSize="medium" />,
  "cloud-devops": <CloudDoneIcon fontSize="medium" />,
  "coding-mentorship": <SchoolIcon fontSize="medium" />,
  "ui-systems": <DevicesIcon fontSize="medium" />,
};

function getAccentStyleMap(
  isDark: boolean,
): Record<
  ServiceItem["accentColor"],
  { bg: string; color: string; border: string }
> {
  return {
    navy: {
      bg: isDark ? "rgba(59, 130, 246, 0.16)" : "rgba(11, 19, 107, 0.08)",
      color: isDark ? "#93C5FD" : brandColors.navy,
      border: isDark ? "rgba(59, 130, 246, 0.34)" : "rgba(11, 19, 107, 0.18)",
    },
    saffron: {
      bg: isDark ? "rgba(243, 139, 32, 0.16)" : brandColors.saffronLight,
      color: isDark ? "#FDBA74" : "#C26100",
      border: "rgba(243, 139, 32, 0.3)",
    },
    green: {
      bg: isDark ? "rgba(34, 197, 94, 0.16)" : brandColors.greenLight,
      color: isDark ? "#86EFAC" : brandColors.green,
      border: isDark ? "rgba(34, 197, 94, 0.32)" : "rgba(19, 120, 6, 0.22)",
    },
  };
}

export default function ServicesSection() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const accentStyleMap = getAccentStyleMap(isDark);

  return (
    <Box
      id="services"
      component="section"
      sx={{ py: { xs: 8, md: 11 }, bgcolor: "background.default" }}
    >
      <Container maxWidth="lg">
        <Stack
          spacing={1.5}
          sx={{ alignItems: "center", textAlign: "center", mb: 6 }}
        >
          <Chip
            label="What We Do"
            size="small"
            sx={{
              bgcolor: isDark
                ? "rgba(59, 130, 246, 0.16)"
                : "rgba(11, 19, 107, 0.08)",
              color: isDark ? "#93C5FD" : brandColors.navy,
              fontWeight: 700,
            }}
          />
          <Typography
            variant="h2"
            sx={{ fontSize: { xs: "1.85rem", md: "2.5rem" } }}
          >
            Solutions Designed to Scale
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 620 }}
          >
            Whether you are launching a digital product or leveling up your
            engineering career, Coding Works brings structure, speed, and
            craftsmanship.
          </Typography>
        </Stack>

        <Grid container spacing={3}>
          {services.map((service) => {
            const accent = accentStyleMap[service.accentColor];
            return (
              <Grid key={service.id} size={{ xs: 12, sm: 6, lg: 3 }}>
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
                        ? "0 14px 30px rgba(0, 0, 0, 0.45)"
                        : "0 14px 30px rgba(11, 19, 107, 0.08)",
                    },
                  }}
                >
                  <CardContent
                    sx={{
                      p: 3,
                      flexGrow: 1,
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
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
                          width: 46,
                          height: 46,
                          borderRadius: 2.5,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          bgcolor: accent.bg,
                          color: accent.color,
                        }}
                      >
                        {serviceIconMap[service.id] ?? <CodeIcon />}
                      </Box>

                      <Chip
                        label={service.tag}
                        size="small"
                        sx={{
                          bgcolor: accent.bg,
                          color: accent.color,
                          border: `1px solid ${accent.border}`,
                          fontWeight: 600,
                        }}
                      />
                    </Stack>

                    <Typography variant="h6" gutterBottom>
                      {service.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        lineHeight: 1.65,
                        mb: 2.5,
                        flexGrow: 1,
                        textAlign: "justify",
                      }}
                    >
                      {service.description}
                    </Typography>

                    <Stack
                      spacing={0.75}
                      sx={{
                        pt: 1.5,
                        borderTop: "1px solid",
                        borderColor: "divider",
                      }}
                    >
                      {service.highlights.map((item) => (
                        <Typography
                          key={item}
                          variant="caption"
                          sx={{ color: "text.primary", fontWeight: 600 }}
                        >
                          • {item}
                        </Typography>
                      ))}
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
