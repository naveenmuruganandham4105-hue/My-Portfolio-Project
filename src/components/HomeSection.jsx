import React from 'react';
import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
import {
  COLORS,
  bounceCue,
  coralPulse,
  fadeSlideRight,
  fadeSlideUp,
  marqueeScroll,
  scaleReveal,
} from '../theme/theme';
import { HOME_CONTENT, HOME_SKILL_ICONS } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';

const MARQUEE_ITEMS = [...HOME_SKILL_ICONS, ...HOME_SKILL_ICONS];

export default function HomeSection() {
  return (
    <Box
      id="home"
      component="section"
      sx={{
        position: 'relative',
        backgroundColor: COLORS.navy,
        pt: { xs: 11, sm: 12.5, md: 14 },
        pb: { xs: 6, md: 8 },
        overflow: 'hidden',
      }}
    >
      {/* Subtle Architectural Dot Pattern Background */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(rgba(244, 237, 237, 0.1) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          opacity: 0.45,
          maskImage:
            'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 65%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 65%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Soft Coral Studio Accent Glow */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          top: { xs: '4%', md: '8%' },
          right: { xs: '-20%', md: '4%' },
          width: { xs: 280, md: 420 },
          height: { xs: 280, md: 420 },
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255, 107, 91, 0.2) 0%, transparent 68%)',
          filter: 'blur(42px)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        {/* Editorial Split Hero */}
        <Grid
          container
          spacing={{ xs: 4, md: 6 }}
          sx={{ alignItems: 'center', mb: { xs: 4.5, md: 6 } }}
        >
          {/* Portrait Stage — Top on mobile, Right on desktop */}
          <Grid
            size={{ xs: 12, md: 5 }}
            sx={{
              order: { xs: 1, md: 2 },
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <Box
              sx={{
                position: 'relative',
                width: { xs: 'min(265px, calc(100% - 16px))', sm: 300, md: 340 },
                animation: `${scaleReveal} 0.8s cubic-bezier(0.22, 1, 0.36, 1) both`,
              }}
            >
              {/* Offset Coral Architectural Backplate */}
              <Box
                aria-hidden="true"
                sx={{
                  position: 'absolute',
                  inset: 0,
                  transform: { xs: 'translate(10px, 10px)', sm: 'translate(14px, 14px)' },
                  borderRadius: '26px',
                  backgroundColor: COLORS.coral,
                }}
              />

              {/* Cream Studio Backdrop Card */}
              <Box
                sx={{
                  position: 'relative',
                  borderRadius: '26px',
                  backgroundColor: COLORS.cream,
                  border: `3px solid ${COLORS.navyDeep}`,
                  overflow: 'hidden',
                  boxShadow: '0 24px 54px rgba(8, 14, 28, 0.45)',
                  transition: 'transform 0.35s ease',
                  '&:hover': {
                    transform: 'translate(-4px, -4px)',
                    '& .portrait-img': {
                      transform: 'scale(1.03)',
                    },
                  },
                }}
              >
                {/* Header Row with Clear Separation */}
                <Box
                  sx={{
                    position: 'relative',
                    zIndex: 2,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    px: 2.5,
                    pt: 1.75,
                    pb: 0.75,
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontWeight: 700,
                      fontSize: '0.7rem',
                      letterSpacing: '0.1em',
                      color: COLORS.navy,
                      opacity: 0.75,
                    }}
                  >
                    PORTFOLIO / 2027
                  </Typography>
                  <Box
                    sx={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      backgroundColor: COLORS.coral,
                      animation: `${coralPulse} 2.2s infinite`,
                    }}
                  />
                </Box>

                {/* Profile Portrait Stage — Zoomed & Cleanly Aligned */}
                <Box
                  sx={{
                    position: 'relative',
                    height: { xs: 285, sm: 325, md: 365 },
                    pt: 1,
                    px: 0,
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}
                >
                  <Box
                    component="img"
                    className="portrait-img"
                    src={HOME_CONTENT.profileImage}
                    alt="Naveen M"
                    fetchPriority="high"
                    decoding="async"
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                      display: 'block',
                      transformOrigin: 'center center',
                      transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />
                </Box>

                {/* Navy Nameplate Ribbon at Bottom */}
                <Box
                  sx={{
                    position: 'relative',
                    zIndex: 2,
                    px: 2.5,
                    py: 1.5,
                    backgroundColor: COLORS.navyDeep,
                    borderTop: `3px solid ${COLORS.coral}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Box>
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontFamily: '"Space Grotesk", sans-serif',
                        fontWeight: 700,
                        color: COLORS.cream,
                        lineHeight: 1.2,
                      }}
                    >
                      NAVEEN M
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: COLORS.coral, fontWeight: 600 }}
                    >
                      Developer & Video Editor
                    </Typography>
                  </Box>
                  <Chip
                    label="BCA"
                    size="small"
                    sx={{
                      height: 24,
                      fontWeight: 800,
                      fontSize: '0.7rem',
                      backgroundColor: COLORS.coral,
                      color: COLORS.navy,
                      borderRadius: '6px',
                    }}
                  />
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Intro & Bio Column — Below Portrait on mobile, Left on desktop */}
          <Grid
            size={{ xs: 12, md: 7 }}
            sx={{
              order: { xs: 2, md: 1 },
              textAlign: { xs: 'center', md: 'left' },
            }}
          >
            <Stack
              spacing={2.25}
              sx={{ alignItems: { xs: 'center', md: 'flex-start' } }}
            >
              {/* Status Pill */}
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.2,
                  maxWidth: '100%',
                  px: { xs: 1.5, sm: 1.8 },
                  py: 0.75,
                  borderRadius: '999px',
                  backgroundColor: 'rgba(244, 237, 237, 0.08)',
                  border: '1px solid rgba(244, 237, 237, 0.2)',
                  animation: `${fadeSlideRight} 0.65s ease-out both`,
                }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    flexShrink: 0,
                    borderRadius: '50%',
                    backgroundColor: COLORS.coral,
                    animation: `${coralPulse} 2s infinite`,
                  }}
                />
                <Typography
                  variant="caption"
                  sx={{
                    fontFamily: '"JetBrains Mono", monospace',
                    fontWeight: 600,
                    fontSize: { xs: '0.66rem', sm: '0.75rem' },
                    letterSpacing: '0.06em',
                    color: COLORS.cream,
                    lineHeight: 1.35,
                  }}
                >
                  {HOME_CONTENT.badgeText}
                </Typography>
              </Box>

              {/* Main Display Greeting */}
              <Box sx={{ animation: `${fadeSlideUp} 0.75s ease-out 0.1s both` }}>
                <Typography
                  component="p"
                  sx={{
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontSize: { xs: '1.1rem', sm: '1.3rem' },
                    fontWeight: 700,
                    letterSpacing: '0.16em',
                    color: COLORS.coral,
                    mb: 0.4,
                  }}
                >
                  {HOME_CONTENT.greeting}
                </Typography>
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '2.4rem', sm: '3.35rem', md: '4rem' },
                    lineHeight: 1.05,
                    color: COLORS.cream,
                  }}
                >
                  {HOME_CONTENT.nameHeading}
                </Typography>
                <Box
                  sx={{
                    mt: 1.4,
                    mx: { xs: 'auto', md: 0 },
                    width: 84,
                    height: 5,
                    borderRadius: '99px',
                    backgroundColor: COLORS.coral,
                  }}
                />
              </Box>

              {/* Highlight Chips */}
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: { xs: 'center', md: 'flex-start' },
                  gap: 1,
                  width: '100%',
                  animation: `${fadeSlideUp} 0.8s ease-out 0.18s both`,
                }}
              >
                {HOME_CONTENT.highlights.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    size="small"
                    sx={{
                      px: 0.75,
                      py: 1.75,
                      fontWeight: 600,
                      fontSize: '0.78rem',
                      color: COLORS.cream,
                      backgroundColor: COLORS.navyElevated,
                      border: '1px solid rgba(244, 237, 237, 0.16)',
                      borderRadius: '8px',
                    }}
                  />
                ))}
              </Box>

              {/* Bio Paragraphs with Coral Editorial Bar */}
              <Box
                sx={{
                  maxWidth: 610,
                  pl: { xs: 0, md: 2.5 },
                  borderLeft: { xs: 'none', md: `4px solid ${COLORS.coral}` },
                  animation: `${fadeSlideUp} 0.85s ease-out 0.25s both`,
                }}
              >
                <Typography
                  variant="h6"
                  component="p"
                  sx={{
                    fontSize: { xs: '1rem', sm: '1.14rem' },
                    fontWeight: 600,
                    lineHeight: 1.62,
                    color: COLORS.cream,
                    mb: 1.15,
                  }}
                >
                  {HOME_CONTENT.paragraphs[0]}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: '0.92rem', sm: '1rem' },
                    lineHeight: 1.7,
                    color: COLORS.creamMuted,
                  }}
                >
                  {HOME_CONTENT.paragraphs[1]}
                </Typography>
              </Box>

              {/* Action Buttons */}
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{
                  pt: 0.5,
                  width: { xs: '100%', sm: 'auto' },
                  maxWidth: { xs: 300, sm: 'none' },
                  animation: `${fadeSlideUp} 0.9s ease-out 0.32s both`,
                }}
              >
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardRoundedIcon />}
                  onClick={() => scrollToSection('projects')}
                  sx={{
                    backgroundColor: COLORS.coral,
                    color: COLORS.navy,
                    fontWeight: 800,
                    boxShadow: '0 10px 26px rgba(255, 107, 91, 0.32)',
                    '&:hover': {
                      backgroundColor: COLORS.coralHover,
                      transform: 'translateY(-3px)',
                      boxShadow: '0 14px 32px rgba(255, 107, 91, 0.48)',
                    },
                  }}
                >
                  View Projects
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<PersonOutlineRoundedIcon />}
                  onClick={() => scrollToSection('about')}
                  sx={{
                    color: COLORS.cream,
                    borderColor: COLORS.cream,
                    borderWidth: 1.5,
                    '&:hover': {
                      borderWidth: 1.5,
                      borderColor: COLORS.coral,
                      backgroundColor: COLORS.coralSoft,
                      transform: 'translateY(-3px)',
                    },
                  }}
                >
                  About Me
                </Button>
              </Stack>
            </Stack>
          </Grid>
        </Grid>

        {/* Compact Cream Horizontal Auto-Scrolling Toolkit Box */}
        <Box
          sx={{
            borderRadius: { xs: '18px', md: '22px' },
            backgroundColor: COLORS.cream,
            color: COLORS.navy,
            px: { xs: 2, sm: 3 },
            py: { xs: 1.8, sm: 2.2 },
            border: '2px solid rgba(244, 237, 237, 0.92)',
            boxShadow: '0 18px 42px rgba(7, 13, 26, 0.38)',
            animation: `${fadeSlideUp} 0.95s ease-out 0.38s both`,
          }}
        >
          {/* Compact Header Row */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 1.5,
              px: 0.5,
            }}
          >
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: COLORS.coral,
                }}
              />
              <Typography
                variant="overline"
                sx={{
                  fontFamily: '"JetBrains Mono", monospace',
                  fontWeight: 800,
                  fontSize: { xs: '0.68rem', sm: '0.74rem' },
                  letterSpacing: '0.14em',
                  color: COLORS.navy,
                  lineHeight: 1,
                }}
              >
                TECHNICAL & CREATIVE TOOLKIT
              </Typography>
            </Stack>

            <Typography
              variant="caption"
              sx={{
                fontFamily: '"JetBrains Mono", monospace',
                fontWeight: 600,
                fontSize: '0.7rem',
                color: 'rgba(20, 33, 61, 0.6)',
                display: { xs: 'none', sm: 'block' },
              }}
            >
              {HOME_SKILL_ICONS.length}
            </Typography>
          </Box>

          {/* Horizontal Auto-Scroll Marquee Viewport */}
          <Box
            sx={{
              position: 'relative',
              overflow: 'hidden',
              width: '100%',
              py: 0.5,
              maskImage:
                'linear-gradient(90deg, transparent 0%, #000 5%, #000 95%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, #000 5%, #000 95%, transparent 100%)',
              '&:hover .toolkit-marquee-track': {
                animationPlayState: 'paused',
              },
            }}
          >
            <Box
              className="toolkit-marquee-track"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: { xs: 1.25, sm: 1.6 },
                width: 'max-content',
                willChange: 'transform',
                animation: `${marqueeScroll} 38s linear infinite`,
              }}
            >
              {MARQUEE_ITEMS.map((skill, idx) => (
                <Tooltip
                  key={`${skill.name}-${idx}`}
                  title={`${skill.name} · ${skill.group}`}
                  arrow
                  placement="top"
                >
                  <Box
                    sx={{
                      flexShrink: 0,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 1.1,
                      px: { xs: 1.4, sm: 1.8 },
                      py: { xs: 0.9, sm: 1.05 },
                      borderRadius: '12px',
                      backgroundColor: '#FFFFFF',
                      border: '1.5px solid rgba(20, 33, 61, 0.1)',
                      boxShadow: '0 3px 10px rgba(20, 33, 61, 0.05)',
                      cursor: 'default',
                      transition: 'all 0.22s ease',
                      '&:hover': {
                        transform: 'translateY(-3px)',
                        borderColor: COLORS.coral,
                        boxShadow: '0 8px 18px rgba(255, 107, 91, 0.24)',
                      },
                    }}
                  >
                    <Box
                      component="img"
                      src={skill.icon}
                      alt={skill.name}
                      sx={{
                        width: { xs: 26, sm: 30 },
                        height: { xs: 26, sm: 30 },
                        objectFit: 'contain',
                        display: 'block',
                      }}
                    />
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 700,
                        fontSize: { xs: '0.78rem', sm: '0.84rem' },
                        color: COLORS.navy,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {skill.name}
                    </Typography>
                  </Box>
                </Tooltip>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Scroll Down Prompt */}
        <Box
          sx={{
            mt: { xs: 3.5, md: 4.5 },
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Box
            onClick={() => scrollToSection('about')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') scrollToSection('about');
            }}
            aria-label="Scroll to About section"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.75,
              px: 2,
              py: 0.7,
              borderRadius: '999px',
              cursor: 'pointer',
              color: COLORS.creamMuted,
              border: '1px solid rgba(244, 237, 237, 0.16)',
              transition: 'all 0.25s ease',
              '&:hover': {
                color: COLORS.coral,
                borderColor: COLORS.coral,
              },
            }}
          >
            <Typography
              variant="caption"
              sx={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              Scroll to About
            </Typography>
            <KeyboardArrowDownRoundedIcon
              sx={{
                fontSize: 20,
                color: COLORS.coral,
                animation: `${bounceCue} 2s infinite`,
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
