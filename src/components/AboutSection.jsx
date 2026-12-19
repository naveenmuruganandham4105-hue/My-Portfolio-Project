import React from 'react';
import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import AccountBalanceRoundedIcon from '@mui/icons-material/AccountBalanceRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import { COLORS, coralPulse, fadeSlideUp } from '../theme/theme';
import { ABOUT_CONTENT, EDUCATION_ITEMS, HOBBY_ITEMS } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';
import HobbyVideoCarousel from './HobbyVideoCarousel';

export default function AboutSection() {
  return (
    <Box
      id="about"
      component="section"
      sx={{
        position: 'relative',
        backgroundColor: COLORS.cream,
        color: COLORS.navy,
        py: { xs: 8, md: 11 },
        overflow: 'hidden',
      }}
    >
      {/* Subtle Light Architectural Grid on Cream */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(rgba(20, 33, 61, 0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        {/* Section Heading */}
        <Box sx={{ mb: { xs: 4, md: 5.5 }, animation: `${fadeSlideUp} 0.7s ease-out both` }}>
          <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', mb: 1 }}>
            <Box
              sx={{
                width: 28,
                height: 4,
                borderRadius: '99px',
                backgroundColor: COLORS.coral,
              }}
            />
            <Typography
              variant="overline"
              sx={{
                fontFamily: '"JetBrains Mono", monospace',
                fontWeight: 800,
                fontSize: '0.78rem',
                letterSpacing: '0.18em',
                color: COLORS.coral,
              }}
            >
              01 · {ABOUT_CONTENT.eyebrow}
            </Typography>
          </Stack>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', sm: '2.55rem', md: '3rem' },
              color: COLORS.navy,
              lineHeight: 1.1,
            }}
          >
            Who I Am & My Journey
          </Typography>
        </Box>

        {/* Sub-section 1: About Me Editorial Card */}
        <Box sx={{ mb: { xs: 7, md: 9 } }}>
          <Paper
            elevation={0}
            sx={{
              position: 'relative',
              p: { xs: 3, sm: 4.5, md: 5.5 },
              borderRadius: '24px',
              backgroundColor: COLORS.navy,
              color: COLORS.cream,
              border: `2px solid ${COLORS.navyDeep}`,
              mr: { xs: '6px', sm: '10px' },
              boxShadow: { xs: '6px 6px 0px #FF6B5B', sm: '10px 10px 0px #FF6B5B' },
              overflow: 'hidden',
            }}
          >
            {/* Decorative Corner Glow */}
            <Box
              aria-hidden="true"
              sx={{
                position: 'absolute',
                top: -70,
                right: -70,
                width: 240,
                height: 240,
                borderRadius: '50%',
                background:
                  'radial-gradient(circle, rgba(255, 107, 91, 0.24) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />

            <Box sx={{ position: 'relative', zIndex: 1 }}>
              {/* Top Pill Row */}
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 1.5,
                  mb: 2.5,
                }}
              >
                <Chip
                  label="FULL-STACK DEVELOPER & FREELANCER"
                  size="small"
                  sx={{
                    fontFamily: '"JetBrains Mono", monospace',
                    fontWeight: 700,
                    fontSize: '0.68rem',
                    letterSpacing: '0.08em',
                    backgroundColor: 'rgba(255, 107, 91, 0.16)',
                    color: COLORS.coral,
                    border: '1px solid rgba(255, 107, 91, 0.45)',
                    borderRadius: '8px',
                  }}
                />
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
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
                      color: COLORS.creamMuted,
                    }}
                  >
                    Open to Freelance
                  </Typography>
                </Stack>
              </Box>

              {/* Editorial Lead Headline */}
              <Typography
                variant="h3"
                sx={{
                  fontSize: { xs: '1.5rem', sm: '1.95rem', md: '2.2rem' },
                  color: COLORS.cream,
                  lineHeight: 1.25,
                  mb: 2.5,
                }}
              >
                {ABOUT_CONTENT.headline}
              </Typography>

              {/* Bio Paragraph Inside Styled Editorial Frame */}
              <Box
                sx={{
                  pl: { xs: 2, sm: 3 },
                  borderLeft: `4px solid ${COLORS.coral}`,
                  mb: 3.5,
                  maxWidth: 900,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: '1rem', sm: '1.12rem' },
                    lineHeight: 1.88,
                    color: 'rgba(244, 237, 237, 0.92)',
                  }}
                >
                  {ABOUT_CONTENT.paragraph}
                </Typography>
              </Box>

              {/* Card Action Bar */}
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                <Button
                  variant="contained"
                  endIcon={<ArrowForwardRoundedIcon />}
                  onClick={() => scrollToSection('contact')}
                  sx={{
                    backgroundColor: COLORS.coral,
                    color: COLORS.navy,
                    fontWeight: 800,
                    '&:hover': {
                      backgroundColor: COLORS.coralHover,
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  Hire Me / Freelance
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<AutoAwesomeRoundedIcon />}
                  onClick={() => scrollToSection('skills')}
                  sx={{
                    color: COLORS.cream,
                    borderColor: 'rgba(244, 237, 237, 0.35)',
                    '&:hover': {
                      borderColor: COLORS.coral,
                      backgroundColor: COLORS.coralSoft,
                    },
                  }}
                >
                  Explore Skills
                </Button>
              </Stack>
            </Box>
          </Paper>
        </Box>

        {/* Sub-section 2: Education */}
        <Box sx={{ mb: { xs: 6.5, md: 8.5 } }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', sm: 'flex-end' },
              gap: 1.5,
              mb: 3.5,
            }}
          >
            <Box>
              <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', mb: 0.8 }}>
                <Box
                  sx={{
                    width: 24,
                    height: 4,
                    borderRadius: '99px',
                    backgroundColor: COLORS.coral,
                  }}
                />
                <Typography
                  variant="overline"
                  sx={{
                    fontFamily: '"JetBrains Mono", monospace',
                    fontWeight: 800,
                    fontSize: '0.76rem',
                    letterSpacing: '0.16em',
                    color: COLORS.coral,
                  }}
                >
                  02 · EDUCATION
                </Typography>
              </Stack>
              <Typography
                variant="h3"
                sx={{
                  fontSize: { xs: '1.65rem', sm: '2.05rem' },
                  color: COLORS.navy,
                }}
              >
                Academic Background
              </Typography>
            </Box>

            <Typography
              variant="body2"
              sx={{
                color: 'rgba(20, 33, 61, 0.7)',
                fontWeight: 500,
              }}
            >
              From Higher Secondary to Postgraduate Computer Applications
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {EDUCATION_ITEMS.map((edu, index) => {
              const isCurrent = edu.status === 'Pursuing';
              return (
                <Grid key={edu.degree} size={{ xs: 12, md: 4 }}>
                  <Paper
                    component="a"
                    href={edu.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${edu.institution} on Google Maps`}
                    elevation={0}
                    sx={{
                      height: '100%',
                      borderRadius: '22px',
                      overflow: 'hidden',
                      textDecoration: 'none',
                      cursor: 'pointer',
                      backgroundColor: '#FFFFFF',
                      border: isCurrent
                        ? `2px solid ${COLORS.coral}`
                        : '1.5px solid rgba(20, 33, 61, 0.14)',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
                      boxShadow: isCurrent
                        ? '0 14px 32px rgba(255, 107, 91, 0.18)'
                        : '0 8px 24px rgba(20, 33, 61, 0.06)',
                      '&:hover': {
                        transform: 'translateY(-6px)',
                        borderColor: COLORS.coral,
                        boxShadow: '0 18px 36px rgba(20, 33, 61, 0.14)',
                        '& .edu-campus-img': {
                          transform: 'scale(1.06)',
                        },
                        '& .edu-map-icon': {
                          color: COLORS.coral,
                          transform: 'translate(2px, -2px)',
                        },
                      },
                    }}
                  >
                    {/* Campus Photo Header */}
                    <Box
                      sx={{
                        position: 'relative',
                        height: 195,
                        overflow: 'hidden',
                        backgroundColor: COLORS.navyDeep,
                      }}
                    >
                      <Box
                        component="img"
                        className="edu-campus-img"
                        src={edu.image}
                        alt={edu.institution}
                        loading="lazy"
                        decoding="async"
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: 'center',
                          display: 'block',
                          transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                      />
                      {/* Gradient Scrim */}
                      <Box
                        aria-hidden="true"
                        sx={{
                          position: 'absolute',
                          inset: 0,
                          background:
                            'linear-gradient(180deg, rgba(20, 33, 61, 0.2) 0%, rgba(20, 33, 61, 0.78) 100%)',
                        }}
                      />

                      {/* Top Level & Status Badges */}
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 14,
                          left: 14,
                          right: 14,
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <Chip
                          label={edu.level}
                          size="small"
                          sx={{
                            height: 26,
                            fontWeight: 800,
                            fontSize: '0.72rem',
                            backgroundColor: COLORS.navy,
                            color: COLORS.cream,
                            border: `1px solid ${COLORS.coral}`,
                            borderRadius: '8px',
                          }}
                        />
                        <Chip
                          label={edu.status}
                          size="small"
                          sx={{
                            height: 26,
                            fontWeight: 800,
                            fontSize: '0.72rem',
                            backgroundColor: isCurrent ? COLORS.coral : COLORS.cream,
                            color: COLORS.navy,
                            borderRadius: '8px',
                          }}
                        />
                      </Box>

                      {/* Bottom Period Pill */}
                      <Box
                        sx={{
                          position: 'absolute',
                          bottom: 12,
                          left: 14,
                          right: 14,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
                          <CalendarMonthRoundedIcon
                            sx={{ fontSize: 16, color: COLORS.coral }}
                          />
                          <Typography
                            variant="caption"
                            sx={{
                              fontFamily: '"JetBrains Mono", monospace',
                              fontWeight: 700,
                              fontSize: '0.76rem',
                              color: COLORS.cream,
                            }}
                          >
                            {edu.period}
                          </Typography>
                        </Stack>
                        <Typography
                          variant="caption"
                          sx={{
                            fontFamily: '"JetBrains Mono", monospace',
                            fontWeight: 700,
                            color: 'rgba(244, 237, 237, 0.75)',
                          }}
                        >
                          0{index + 1}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Card Details */}
                    <Box
                      sx={{
                        p: 2.75,
                        flexGrow: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: 1.5,
                      }}
                    >
                      <Box>
                        <Typography
                          variant="caption"
                          sx={{
                            fontFamily: '"JetBrains Mono", monospace',
                            fontWeight: 700,
                            fontSize: '0.7rem',
                            letterSpacing: '0.06em',
                            color: COLORS.coral,
                            textTransform: 'uppercase',
                            display: 'block',
                            mb: 0.6,
                          }}
                        >
                          {edu.stream}
                        </Typography>
                        <Typography
                          variant="h6"
                          sx={{
                            fontFamily: '"Space Grotesk", sans-serif',
                            fontWeight: 700,
                            fontSize: '1.12rem',
                            lineHeight: 1.32,
                            color: COLORS.navy,
                          }}
                        >
                          {edu.degree}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          pt: 1.5,
                          borderTop: '1px solid rgba(20, 33, 61, 0.1)',
                          display: 'flex',
                          alignItems: 'flex-start',
                          justifyContent: 'space-between',
                          gap: 1,
                        }}
                      >
                        <Stack
                          direction="row"
                          spacing={1}
                          sx={{ alignItems: 'flex-start' }}
                        >
                          <AccountBalanceRoundedIcon
                            sx={{
                              fontSize: 18,
                              color: COLORS.coral,
                              mt: 0.2,
                              flexShrink: 0,
                            }}
                          />
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 600,
                              color: 'rgba(20, 33, 61, 0.82)',
                              lineHeight: 1.45,
                            }}
                          >
                            {edu.institution}
                          </Typography>
                        </Stack>
                        <OpenInNewRoundedIcon
                          className="edu-map-icon"
                          sx={{
                            fontSize: 17,
                            color: 'rgba(20, 33, 61, 0.45)',
                            mt: 0.2,
                            flexShrink: 0,
                            transition: 'all 0.25s ease',
                          }}
                        />
                      </Box>
                    </Box>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        </Box>

        {/* Sub-section 3: Hobbies */}
        <Box>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', sm: 'flex-end' },
              gap: 1.5,
              mb: 3.5,
            }}
          >
            <Box>
              <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', mb: 0.8 }}>
                <Box
                  sx={{
                    width: 24,
                    height: 4,
                    borderRadius: '99px',
                    backgroundColor: COLORS.coral,
                  }}
                />
                <Typography
                  variant="overline"
                  sx={{
                    fontFamily: '"JetBrains Mono", monospace',
                    fontWeight: 800,
                    fontSize: '0.76rem',
                    letterSpacing: '0.16em',
                    color: COLORS.coral,
                  }}
                >
                  03 · HOBBIES
                </Typography>
              </Stack>
              <Typography
                variant="h3"
                sx={{
                  fontSize: { xs: '1.65rem', sm: '2.05rem' },
                  color: COLORS.navy,
                }}
              >
                Creative Side & Motion Work
              </Typography>
            </Box>

            <Typography
              variant="body2"
              sx={{
                color: 'rgba(20, 33, 61, 0.7)',
                fontWeight: 500,
              }}
            >
              Use next / previous arrows or swipe to explore
            </Typography>
          </Box>

          <Stack spacing={3.5}>
            {HOBBY_ITEMS.map((hobby) => (
              <HobbyVideoCarousel key={hobby.id} hobby={hobby} />
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
