import { useState, type FormEvent } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Grid,
  MenuItem,
  Paper,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import { brandColors } from "../theme";

interface FormState {
  name: string;
  email: string;
  interest: string;
  message: string;
}

const initialFormState: FormState = {
  name: "",
  email: "",
  interest: "Web Application",
  message: "",
};

const interestOptions = [
  "Web Application",
  "UI/UX & Design System",
  "Cloud & DevOps",
  "Coding Cohort / Mentorship",
];

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [toastOpen, setToastOpen] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setToastOpen(true);
    setForm(initialFormState);
  };

  return (
    <Box
      id="contact"
      component="section"
      sx={{ py: { xs: 8, md: 11 }, bgcolor: "background.default" }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ alignItems: "stretch" }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Paper
              elevation={0}
              sx={{
                height: "100%",
                p: { xs: 3.5, md: 4.5 },
                borderRadius: 4,
                bgcolor: brandColors.navy,
                color: "#FFFFFF",
                border: "1px solid rgba(148, 163, 184, 0.16)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <Box>
                <Chip
                  label="Get In Touch"
                  size="small"
                  sx={{
                    bgcolor: "rgba(255, 255, 255, 0.14)",
                    color: "#FFFFFF",
                    fontWeight: 700,
                    mb: 2.5,
                  }}
                />
                <Typography
                  variant="h3"
                  sx={{ fontSize: { xs: "1.75rem", md: "2.1rem" }, mb: 1.5 }}
                >
                  Ready to build something great?
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "rgba(255, 255, 255, 0.8)",
                    lineHeight: 1.7,
                    textAlign: "justify",
                  }}
                >
                  Share your project idea, timeline, or mentorship goals. Our
                  team at Coding Works will get back to you within 24 hours.
                </Typography>
              </Box>

              <Stack spacing={2.25} sx={{ mt: 5 }}>
                <Stack
                  direction="row"
                  spacing={1.75}
                  sx={{ alignItems: "center" }}
                >
                  <EmailIcon sx={{ color: brandColors.saffron }} />
                  <Typography variant="body2">
                    {import.meta.env.VITE_SUPPORT_EMAIL}
                  </Typography>
                </Stack>

                <Stack
                  direction="row"
                  spacing={1.75}
                  sx={{ alignItems: "center" }}
                >
                  <PhoneIcon sx={{ color: brandColors.saffron }} />
                  <Typography variant="body2">
                    {import.meta.env.VITE_SUPPORT_PHONE}
                  </Typography>
                </Stack>
              </Stack>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3.5, md: 4.5 },
                borderRadius: 4,
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
              }}
            >
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
                Send Us a Message
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Tell us what you are building or looking to learn.
              </Typography>

              <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={2.5}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      required
                      label="Your Name"
                      placeholder="Gaurav Sharma"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      required
                      type="email"
                      label="Email Address"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      select
                      label="What are you interested in?"
                      value={form.interest}
                      onChange={(e) =>
                        setForm({ ...form, interest: e.target.value })
                      }
                    >
                      {interestOptions.map((option) => (
                        <MenuItem key={option} value={option}>
                          {option}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      required
                      multiline
                      rows={4}
                      label="Project Details"
                      placeholder="Briefly describe your goals, timeline, or questions..."
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      size="large"
                      endIcon={<ArrowForwardIcon />}
                      sx={{ px: 3.5, py: 1.4 }}
                    >
                      Send Inquiry
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={toastOpen}
        autoHideDuration={4500}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={() => setToastOpen(false)}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          Thanks for reaching out to Coding Works! We&apos;ll reply soon.
        </Alert>
      </Snackbar>
    </Box>
  );
}
