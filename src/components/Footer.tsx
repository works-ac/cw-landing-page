import {
  Box,
  Container,
  Divider,
  IconButton,
  Link,
  Stack,
  Typography,
} from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import { navItems } from '../data/landingData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#0B1120',
        color: '#E2E8F0',
        borderTop: '1px solid',
        borderColor: 'divider',
        pt: 6,
        pb: 4,
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={3}
          sx={{
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', md: 'center' },
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Box
              component="img"
              src="/cw.jpeg"
              alt="Coding Works logo"
              sx={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                bgcolor: '#FFFFFF',
                p: 0.25,
                objectFit: 'cover',
              }}
            />
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#FFFFFF' }}>
                Coding Works
              </Typography>
              <Typography variant="caption" sx={{ color: '#94A3B8' }}>
                Code • Build • Ship
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 3 }}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                underline="hover"
                sx={{ color: '#CBD5E1', fontSize: '0.9rem', fontWeight: 500 }}
              >
                {item.label}
              </Link>
            ))}
          </Stack>

          <Stack direction="row" spacing={1}>
            <IconButton
              aria-label="Coding Works GitHub"
              href="#contact"
              sx={{ color: '#CBD5E1', '&:hover': { color: '#FFFFFF' } }}
            >
              <GitHubIcon fontSize="small" />
            </IconButton>
            <IconButton
              aria-label="Coding Works LinkedIn"
              href="#contact"
              sx={{ color: '#CBD5E1', '&:hover': { color: '#FFFFFF' } }}
            >
              <LinkedInIcon fontSize="small" />
            </IconButton>
            <IconButton
              aria-label="Email Coding Works"
              href="mailto:hello@codingworks.dev"
              sx={{ color: '#CBD5E1', '&:hover': { color: '#FFFFFF' } }}
            >
              <EmailIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Stack>

        <Divider sx={{ my: 3.5, borderColor: 'rgba(255, 255, 255, 0.1)' }} />

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1}
          sx={{
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
          }}
        >
          <Typography variant="caption" sx={{ color: '#94A3B8' }}>
            &copy; {currentYear} Coding Works. All rights reserved.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
