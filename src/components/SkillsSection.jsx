import React, { useState } from 'react';
import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import WebRoundedIcon from '@mui/icons-material/WebRounded';
import DnsRoundedIcon from '@mui/icons-material/DnsRounded';
import LayersRoundedIcon from '@mui/icons-material/LayersRounded';
import StorageRoundedIcon from '@mui/icons-material/StorageRounded';
import MergeTypeRoundedIcon from '@mui/icons-material/MergeTypeRounded';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';
import ThreeDRotationRoundedIcon from '@mui/icons-material/ThreeDRotationRounded';
import MovieCreationRoundedIcon from '@mui/icons-material/MovieCreationRounded';
import DesignServicesRoundedIcon from '@mui/icons-material/DesignServicesRounded';
import PsychologyRoundedIcon from '@mui/icons-material/PsychologyRounded';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import { COLORS, fadeSlideUp } from '../theme/theme';
import { SKILL_DOMAIN_TABS, SKILL_GROUPS } from '../data/portfolioData';

const CATEGORY_ICONS = {
  programming: <CodeRoundedIcon fontSize="small" />,
  frontend: <WebRoundedIcon fontSize="small" />,
  backend: <DnsRoundedIcon fontSize="small" />,
  fullstack: <LayersRoundedIcon fontSize="small" />,
  database: <StorageRoundedIcon fontSize="small" />,
  'version-control': <MergeTypeRoundedIcon fontSize="small" />,
  'data-security': <SecurityRoundedIcon fontSize="small" />,
  'animation-vfx': <ThreeDRotationRoundedIcon fontSize="small" />,
  'video-editing': <MovieCreationRoundedIcon fontSize="small" />,
  'design-productivity': <DesignServicesRoundedIcon fontSize="small" />,
  'soft-skills': <PsychologyRoundedIcon fontSize="small" />,
  languages: <TranslateRoundedIcon fontSize="small" />,
};

export default function SkillsSection() {
  const [selectedDomain, setSelectedDomain] = useState('All');

  const visibleGroups =
    selectedDomain === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.domain === selectedDomain);

  return (
    <Box
      id="skills"
      component="section"
      sx={{
        position: 'relative',
        backgroundColor: COLORS.navy,
        color: COLORS.cream,
        py: { xs: 8, md: 11 },
        overflow: 'hidden',
      }}
    >
      {/* Subtle Architectural Dot Pattern */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(rgba(244, 237, 237, 0.09) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          opacity: 0.4,
          pointerEvents: 'none',
        }}
      />

      {/* Ambient Coral Glow */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          bottom: '-10%',
          left: '-8%',
          width: { xs: 260, md: 420 },
          height: { xs: 260, md: 420 },
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255, 107, 91, 0.16) 0%, transparent 70%)',
          filter: 'blur(42px)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        {/* Section Heading + Filter Tabs */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', md: 'flex-end' },
            gap: 3,
            mb: { xs: 4.5, md: 6 },
            animation: `${fadeSlideUp} 0.7s ease-out both`,
          }}
        >
          <Box>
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
                02 · SKILLS & CAPABILITIES
              </Typography>
            </Stack>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', sm: '2.55rem', md: '3rem' },
                color: COLORS.cream,
                lineHeight: 1.1,
              }}
            >
              Technical, Creative & Soft Skills
            </Typography>
          </Box>

          {/* Interactive Domain Filter Pills */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, width: { xs: '100%', md: 'auto' } }}>
            {SKILL_DOMAIN_TABS.map((tab) => {
              const isActive = selectedDomain === tab;
              return (
                <Button
                  key={tab}
                  size="small"
                  onClick={() => setSelectedDomain(tab)}
                  sx={{
                    px: { xs: 1.6, sm: 1.9 },
                    py: 0.75,
                    minHeight: 34,
                    lineHeight: 1.25,
                    whiteSpace: 'nowrap',
                    fontSize: { xs: '0.76rem', sm: '0.8rem' },
                    fontWeight: 700,
                    borderRadius: '999px',
                    backgroundColor: isActive
                      ? COLORS.coral
                      : 'rgba(244, 237, 237, 0.07)',
                    color: isActive ? COLORS.navy : COLORS.cream,
                    border: isActive
                      ? `1px solid ${COLORS.coral}`
                      : '1px solid rgba(244, 237, 237, 0.18)',
                    '&:hover': {
                      backgroundColor: isActive
                        ? COLORS.coralHover
                        : COLORS.coralSoft,
                      borderColor: COLORS.coral,
                    },
                  }}
                >
                  {tab}
                </Button>
              );
            })}
          </Box>
        </Box>

        {/* Cream Bento Skill Category Cards */}
        <Grid container spacing={2.75}>
          {visibleGroups.map((group) => {
            const isLanguages = group.type === 'languages';
            const isLongList = group.id === 'data-security';

            return (
              <Grid key={group.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                <Paper
                  elevation={0}
                  sx={{
                    height: '100%',
                    p: { xs: 2.5, sm: 2.75 },
                    borderRadius: '22px',
                    backgroundColor: COLORS.cream,
                    color: COLORS.navy,
                    border: '2px solid rgba(244, 237, 237, 0.9)',
                    boxShadow: '0 16px 38px rgba(7, 13, 26, 0.35)',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      borderColor: COLORS.coral,
                      boxShadow: '0 20px 44px rgba(255, 107, 91, 0.18)',
                    },
                  }}
                >
                  {/* Card Header */}
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 1.5,
                      pb: 1.75,
                      mb: 2,
                      borderBottom: '1.5px solid rgba(20, 33, 61, 0.1)',
                    }}
                  >
                    <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', minWidth: 0 }}>
                      <Box
                        sx={{
                          width: 38,
                          height: 38,
                          borderRadius: '11px',
                          display: 'grid',
                          placeItems: 'center',
                          backgroundColor: COLORS.navy,
                          color: COLORS.coral,
                          flexShrink: 0,
                        }}
                      >
                        {CATEGORY_ICONS[group.id]}
                      </Box>
                      <Typography
                        variant="h6"
                        sx={{
                          fontFamily: '"Space Grotesk", sans-serif',
                          fontWeight: 700,
                          fontSize: '1.08rem',
                          lineHeight: 1.25,
                          color: COLORS.navy,
                        }}
                      >
                        {group.title}
                      </Typography>
                    </Stack>

                    <Chip
                      label={group.items.length}
                      size="small"
                      sx={{
                        height: 24,
                        minWidth: 28,
                        fontFamily: '"JetBrains Mono", monospace',
                        fontWeight: 800,
                        fontSize: '0.72rem',
                        backgroundColor: COLORS.coral,
                        color: COLORS.navy,
                        borderRadius: '8px',
                        flexShrink: 0,
                      }}
                    />
                  </Box>

                  {/* Card Items */}
                  {isLanguages ? (
                    <Stack spacing={1.5} sx={{ flexGrow: 1, justifyContent: 'center' }}>
                      {group.items.map((lang) => (
                        <Box
                          key={lang.name}
                          sx={{
                            p: 1.5,
                            borderRadius: '14px',
                            backgroundColor: '#FFFFFF',
                            border: '1.5px solid rgba(20, 33, 61, 0.1)',
                          }}
                        >
                          <Box
                            sx={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: 1,
                              mb: 1,
                            }}
                          >
                            <Stack direction="row" spacing={1.15} sx={{ alignItems: 'center' }}>
                              <Box
                                sx={{
                                  width: 32,
                                  height: 32,
                                  borderRadius: '9px',
                                  display: 'grid',
                                  placeItems: 'center',
                                  backgroundColor: COLORS.navy,
                                  color: COLORS.cream,
                                  fontFamily: '"JetBrains Mono", monospace',
                                  fontWeight: 800,
                                  fontSize: '0.72rem',
                                  flexShrink: 0,
                                }}
                              >
                                {lang.code}
                              </Box>
                              <Typography
                                variant="body2"
                                sx={{
                                  fontWeight: 700,
                                  color: COLORS.navy,
                                  fontSize: '0.9rem',
                                }}
                              >
                                {lang.name}
                              </Typography>
                            </Stack>
                            <Chip
                              label={lang.level}
                              size="small"
                              sx={{
                                height: 22,
                                fontFamily: '"JetBrains Mono", monospace',
                                fontWeight: 700,
                                fontSize: '0.68rem',
                                backgroundColor: 'rgba(255, 107, 91, 0.16)',
                                color: COLORS.navy,
                                border: '1px solid rgba(255, 107, 91, 0.4)',
                                borderRadius: '6px',
                              }}
                            />
                          </Box>
                          <LinearProgress
                            variant="determinate"
                            value={lang.percent}
                            sx={{
                              height: 6,
                              borderRadius: '99px',
                              backgroundColor: 'rgba(20, 33, 61, 0.1)',
                              '& .MuiLinearProgress-bar': {
                                borderRadius: '99px',
                                backgroundColor: COLORS.coral,
                              },
                            }}
                          />
                        </Box>
                      ))}
                    </Stack>
                  ) : (
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: isLongList ? 'column' : 'row',
                        flexWrap: isLongList ? 'nowrap' : 'wrap',
                        gap: 1.15,
                        alignContent: 'flex-start',
                      }}
                    >
                      {group.items.map((skill) => (
                        <Box
                          key={skill.name}
                          sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 1.15,
                            px: 1.35,
                            py: 1,
                            width: isLongList ? '100%' : 'auto',
                            borderRadius: '13px',
                            backgroundColor: '#FFFFFF',
                            border: '1.5px solid rgba(20, 33, 61, 0.1)',
                            boxShadow: '0 3px 10px rgba(20, 33, 61, 0.04)',
                            transition: 'all 0.22s ease',
                            '&:hover': {
                              transform: 'translateY(-2px)',
                              borderColor: COLORS.coral,
                              boxShadow: '0 8px 18px rgba(255, 107, 91, 0.2)',
                            },
                          }}
                        >
                          <Box
                            sx={{
                              width: 34,
                              height: 34,
                              borderRadius: '9px',
                              overflow: 'hidden',
                              backgroundColor: '#FFFFFF',
                              border: '1px solid rgba(20, 33, 61, 0.08)',
                              display: 'grid',
                              placeItems: 'center',
                              p: 0.35,
                              flexShrink: 0,
                            }}
                          >
                            <Box
                              component="img"
                              src={skill.icon}
                              alt={skill.name}
                              loading="lazy"
                              decoding="async"
                              sx={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'contain',
                                display: 'block',
                              }}
                            />
                          </Box>

                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 700,
                              fontSize: '0.84rem',
                              color: COLORS.navy,
                              lineHeight: 1.3,
                            }}
                          >
                            {skill.name}
                          </Typography>

                          {skill.tag && (
                            <Chip
                              label={skill.tag}
                              size="small"
                              sx={{
                                height: 20,
                                fontFamily: '"JetBrains Mono", monospace',
                                fontWeight: 700,
                                fontSize: '0.64rem',
                                backgroundColor: 'rgba(255, 107, 91, 0.16)',
                                color: COLORS.navy,
                                borderRadius: '6px',
                              }}
                            />
                          )}
                        </Box>
                      ))}
                    </Box>
                  )}
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
