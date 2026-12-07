import { useState } from 'react';
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
  type PaletteMode,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { navItems } from '../data/landingData';
import { brandColors } from '../theme';

interface NavbarProps {
  mode: PaletteMode;
  onToggleTheme: () => void;
}

export default function Navbar({ mode, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = mode === 'dark';

  const toggleDrawer = (open: boolean) => () => {
    setMobileOpen(open);
  };

  const renderThemeToggle = () => (
    <Tooltip title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
      <IconButton
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        onClick={onToggleTheme}
        sx={{
          color: isDark ? brandColors.saffron : brandColors.navy,
          border: '1px solid',
          borderColor: isDark ? 'rgba(148, 163, 184, 0.22)' : 'rgba(11, 19, 107, 0.14)',
          borderRadius: 2.5,
          width: 40,
          height: 40,
          '&:hover': {
            bgcolor: isDark ? 'rgba(243, 139, 32, 0.12)' : 'rgba(11, 19, 107, 0.06)',
          },
        }}
      >
        {isDark ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
      </IconButton>
    </Tooltip>
  );

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: isDark ? 'rgba(6, 10, 20, 0.86)' : 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid',
          borderColor: 'divider',
          color: 'text.primary',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', py: 0.75 }}>
            <Box
              component="a"
              href="#home"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                textDecoration: 'none',
                color: 'inherit',
              }}
            >
              <Box
                component="img"
                src="/cw.jpeg"
                alt="Coding Works logo"
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  bgcolor: '#FFFFFF',
                  p: 0.25,
                  border: isDark
                    ? '1px solid rgba(148, 163, 184, 0.28)'
                    : '1px solid rgba(11, 19, 107, 0.14)',
                }}
              />
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    lineHeight: 1.1,
                    color: isDark ? '#F8FAFC' : brandColors.navy,
                    fontWeight: 800,
                    fontSize: '1.125rem',
                  }}
                >
                  Coding Works
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: 'text.secondary', fontWeight: 500, display: 'block' }}
                >
                  Code • Build • Ship
                </Typography>
              </Box>
            </Box>

            <Stack
              direction="row"
              spacing={1}
              sx={{ alignItems: 'center', display: { xs: 'none', md: 'flex' } }}
            >
              {navItems.map((item) => (
                <Button
                  key={item.href}
                  href={item.href}
                  color="inherit"
                  sx={{
                    color: 'text.secondary',
                    fontWeight: 600,
                    px: 1.75,
                    '&:hover': {
                      color: isDark ? '#F8FAFC' : brandColors.navy,
                      bgcolor: isDark
                        ? 'rgba(148, 163, 184, 0.12)'
                        : 'rgba(11, 19, 107, 0.05)',
                      boxShadow: 'none',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
              {renderThemeToggle()}
              <Button
                href="#contact"
                variant="contained"
                color="primary"
                endIcon={<ArrowForwardIcon />}
                sx={{ ml: 1 }}
              >
                Start a Project
              </Button>
            </Stack>

            <Stack
              direction="row"
              spacing={1}
              sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center' }}
            >
              {renderThemeToggle()}
              <IconButton
                aria-label="Open navigation menu"
                onClick={toggleDrawer(true)}
                sx={{ color: isDark ? '#F8FAFC' : brandColors.navy }}
              >
                <MenuIcon />
              </IconButton>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={toggleDrawer(false)}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              p: 2,
              bgcolor: 'background.paper',
              backgroundImage: 'none',
            },
          },
        }}
      >
        <Stack
          direction="row"
          sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 2 }}
        >
          <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
            <Box
              component="img"
              src="/cw.jpeg"
              alt="Coding Works logo"
              sx={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                objectFit: 'cover',
                bgcolor: '#FFFFFF',
                p: 0.2,
              }}
            />
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 800, color: isDark ? '#F8FAFC' : brandColors.navy }}
            >
              Coding Works
            </Typography>
          </Stack>
          <IconButton aria-label="Close navigation menu" onClick={toggleDrawer(false)}>
            <CloseIcon />
          </IconButton>
        </Stack>

        <List>
          {navItems.map((item) => (
            <ListItem key={item.href} disablePadding>
              <ListItemButton
                component="a"
                href={item.href}
                onClick={toggleDrawer(false)}
                sx={{ borderRadius: 2 }}
              >
                <ListItemText
                  primary={item.label}
                  slotProps={{ primary: { sx: { fontWeight: 600 } } }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Box sx={{ mt: 2, px: 1 }}>
          <Button
            fullWidth
            variant="contained"
            color="primary"
            href="#contact"
            onClick={toggleDrawer(false)}
            endIcon={<ArrowForwardIcon />}
          >
            Start a Project
          </Button>
        </Box>
      </Drawer>
    </>
  );
}
