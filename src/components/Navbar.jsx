import React, { Suspense, lazy, useState } from 'react';
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
  useScrollTrigger,
} from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import WorkspacesRoundedIcon from '@mui/icons-material/WorkspacesRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import MailRoundedIcon from '@mui/icons-material/MailRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import { COLORS } from '../theme/theme';
import { BRAND_ICON, NAV_ITEMS, PORTFOLIO_TITLE } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';

const ResumeDialog = lazy(() => import('./ResumeDialog'));

const CURRENT_YEAR = new Date().getFullYear();

const NAV_ICONS = {
  home: <HomeRoundedIcon fontSize="small" />,
  about: <PersonRoundedIcon fontSize="small" />,
  skills: <AutoAwesomeRoundedIcon fontSize="small" />,
  projects: <WorkspacesRoundedIcon fontSize="small" />,
  certificates: <WorkspacePremiumRoundedIcon fontSize="small" />,
  contact: <MailRoundedIcon fontSize="small" />,
};

export default function Navbar({ activeSection }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [resumeMounted, setResumeMounted] = useState(false);

  const scrolled = useScrollTrigger({
    disableHysteresis: true,
    threshold: 20,
  });

  const handleNavClick = (id) => {
    setDrawerOpen(false);
    scrollToSection(id);
  };

  const handleOpenResume = () => {
    setDrawerOpen(false);
    setResumeMounted(true);
    setResumeOpen(true);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backgroundColor: scrolled
            ? 'rgba(13, 23, 43, 0.92)'
            : 'rgba(20, 33, 61, 0.78)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: scrolled
            ? '1px solid rgba(255, 107, 91, 0.28)'
            : '1px solid rgba(244, 237, 237, 0.12)',
          transition: 'all 0.3s ease',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 66, md: 76 },
              justifyContent: 'space-between',
              gap: 1.5,
            }}
          >
            {/* Brand Title */}
            <Box
              component="a"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1.25,
                textDecoration: 'none',
                color: 'inherit',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <Box
                sx={{
                  width: { xs: 34, md: 38 },
                  height: { xs: 34, md: 38 },
                  borderRadius: '10px',
                  overflow: 'hidden',
                  backgroundColor: COLORS.cream,
                  border: `2px solid ${COLORS.coral}`,
                  boxShadow: { xs: '2px 2px 0px #FF6B5B', md: '3px 3px 0px #FF6B5B' },
                  transition: 'transform 0.25s ease',
                  '&:hover': {
                    transform: 'translate(-1px, -1px)',
                  },
                }}
              >
                <Box
                  component="img"
                  src={BRAND_ICON}
                  alt="Naveen M"
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    display: 'block',
                  }}
                />
              </Box>
              <Typography
                variant="h6"
                component="span"
                sx={{
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 700,
                  fontSize: { xs: '1.04rem', sm: '1.15rem', md: '1.28rem' },
                  letterSpacing: '-0.02em',
                  color: COLORS.cream,
                  whiteSpace: 'nowrap',
                }}
              >
                {PORTFOLIO_TITLE}
                <Box component="span" sx={{ color: COLORS.coral }}>
                  .
                </Box>
              </Typography>
            </Box>

            {/* Desktop Navigation + Fixed Download Resume CTA */}
            <Stack
              direction="row"
              spacing={0.5}
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
              }}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    sx={{
                      position: 'relative',
                      px: 1.5,
                      py: 1,
                      fontSize: '0.88rem',
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? COLORS.coral : COLORS.cream,
                      backgroundColor: 'transparent',
                      borderRadius: '8px',
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        left: '50%',
                        bottom: 4,
                        width: isActive ? '24px' : '0px',
                        height: '2.5px',
                        borderRadius: '99px',
                        backgroundColor: COLORS.coral,
                        transform: 'translateX(-50%)',
                        transition: 'width 0.25s ease',
                      },
                      '&:hover': {
                        color: COLORS.coral,
                        backgroundColor: 'rgba(244, 237, 237, 0.05)',
                        '&::after': {
                          width: '24px',
                        },
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}

              <Button
                variant="contained"
                size="small"
                onClick={handleOpenResume}
                startIcon={<DownloadRoundedIcon fontSize="small" />}
                sx={{
                  ml: 1,
                  px: 2,
                  py: 0.9,
                  fontSize: '0.84rem',
                  fontWeight: 800,
                  borderRadius: '10px',
                  backgroundColor: COLORS.coral,
                  color: COLORS.navy,
                  boxShadow: '0 6px 18px rgba(255, 107, 91, 0.28)',
                  '&:hover': {
                    backgroundColor: COLORS.coralHover,
                    transform: 'translateY(-2px)',
                    boxShadow: '0 10px 24px rgba(255, 107, 91, 0.42)',
                  },
                }}
              >
                Download Resume
              </Button>
            </Stack>

            {/* Mobile Fixed Resume Button + Sidebar Trigger */}
            <Stack
              direction="row"
              spacing={0.85}
              sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', flexShrink: 0 }}
            >
              <Button
                variant="contained"
                size="small"
                onClick={handleOpenResume}
                startIcon={<DownloadRoundedIcon sx={{ fontSize: 16 }} />}
                sx={{
                  px: 1.25,
                  py: 0.65,
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  borderRadius: '9px',
                  backgroundColor: COLORS.coral,
                  color: COLORS.navy,
                  minWidth: 'auto',
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    backgroundColor: COLORS.coralHover,
                  },
                }}
              >
                Resume
              </Button>

              <IconButton
                aria-label="Open navigation sidebar"
                onClick={() => setDrawerOpen(true)}
                sx={{
                  color: COLORS.cream,
                  backgroundColor: 'rgba(244, 237, 237, 0.07)',
                  border: '1px solid rgba(244, 237, 237, 0.2)',
                  borderRadius: '10px',
                  p: 1,
                  '&:hover': {
                    borderColor: COLORS.coral,
                    color: COLORS.coral,
                    backgroundColor: COLORS.coralSoft,
                  },
                }}
              >
                <MenuRoundedIcon />
              </IconButton>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Sidebar Drawer */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: 290,
            backgroundColor: COLORS.navyDeep,
            borderRight: `2px solid ${COLORS.coral}`,
          },
        }}
      >
        <Box
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <Box>
            {/* Cream Header Strip inside Sidebar */}
            <Box
              sx={{
                px: 2.5,
                py: 2.25,
                backgroundColor: COLORS.cream,
                color: COLORS.navy,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
                <Box
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: '9px',
                    overflow: 'hidden',
                    backgroundColor: COLORS.navy,
                    border: `1.5px solid ${COLORS.coral}`,
                    flexShrink: 0,
                  }}
                >
                  <Box
                    component="img"
                    src={BRAND_ICON}
                    alt="Naveen M"
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                      display: 'block',
                    }}
                  />
                </Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontWeight: 800,
                    fontSize: '1.15rem',
                    color: COLORS.navy,
                  }}
                >
                  {PORTFOLIO_TITLE}
                  <Box component="span" sx={{ color: COLORS.coral }}>
                    .
                  </Box>
                </Typography>
              </Stack>

              <IconButton
                aria-label="Close navigation sidebar"
                onClick={() => setDrawerOpen(false)}
                sx={{
                  color: COLORS.navy,
                  border: '1px solid rgba(20, 33, 61, 0.2)',
                  borderRadius: '8px',
                  '&:hover': {
                    backgroundColor: COLORS.coral,
                    color: COLORS.navy,
                    borderColor: COLORS.coral,
                  },
                }}
              >
                <CloseRoundedIcon fontSize="small" />
              </IconButton>
            </Box>

            {/* Sidebar Links */}
            <List sx={{ px: 1.5, pt: 1.75 }}>
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <ListItem key={item.id} disablePadding sx={{ mb: 0.75 }}>
                    <ListItemButton
                      onClick={() => handleNavClick(item.id)}
                      sx={{
                        borderRadius: '10px',
                        py: 1.15,
                        px: 1.75,
                        backgroundColor: isActive
                          ? COLORS.coralSoft
                          : 'transparent',
                        borderLeft: isActive
                          ? `4px solid ${COLORS.coral}`
                          : '4px solid transparent',
                        '&:hover': {
                          backgroundColor: 'rgba(244, 237, 237, 0.06)',
                        },
                      }}
                    >
                      <ListItemIcon
                        sx={{
                          minWidth: 38,
                          color: isActive ? COLORS.coral : COLORS.creamMuted,
                        }}
                      >
                        {NAV_ICONS[item.id]}
                      </ListItemIcon>
                      <ListItemText
                        primary={item.label}
                        primaryTypographyProps={{
                          fontWeight: isActive ? 700 : 500,
                          fontSize: '0.96rem',
                          color: isActive ? COLORS.cream : COLORS.creamMuted,
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                );
              })}
            </List>

            <Box sx={{ px: 2, pt: 1 }}>
              <Button
                fullWidth
                variant="contained"
                onClick={handleOpenResume}
                startIcon={<DownloadRoundedIcon />}
                sx={{
                  py: 1.15,
                  backgroundColor: COLORS.coral,
                  color: COLORS.navy,
                  fontWeight: 800,
                  borderRadius: '10px',
                  '&:hover': {
                    backgroundColor: COLORS.coralHover,
                  },
                }}
              >
                Download Resume
              </Button>
            </Box>
          </Box>

          <Box sx={{ p: 2.5 }}>
            <Divider sx={{ mb: 2 }} />
            <Typography
              variant="caption"
              sx={{
                color: COLORS.creamMuted,
                display: 'block',
                textAlign: 'center',
              }}
            >
              © {CURRENT_YEAR} Naveen M · {PORTFOLIO_TITLE}
            </Typography>
          </Box>
        </Box>
      </Drawer>

      {/* Gated Resume Modal */}
      {resumeMounted && (
        <Suspense fallback={null}>
          <ResumeDialog open={resumeOpen} onClose={() => setResumeOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
