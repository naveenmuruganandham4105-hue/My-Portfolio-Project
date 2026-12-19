import React, { useState } from 'react';
import {
  Box,
  Button,
  Chip,
  Collapse,
  Container,
  Dialog,
  DialogContent,
  Grid,
  IconButton,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchRoundedIcon from '@mui/icons-material/LaunchRounded';
import ZoomInRoundedIcon from '@mui/icons-material/ZoomInRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import SportsEsportsRoundedIcon from '@mui/icons-material/SportsEsportsRounded';
import PaletteRoundedIcon from '@mui/icons-material/PaletteRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import RocketLaunchRoundedIcon from '@mui/icons-material/RocketLaunchRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import { COLORS, coralPulse, fadeSlideUp } from '../theme/theme';
import { PROJECT_ITEMS } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';

function ProjectCard({ project, index, onOpenLightbox }) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const totalImages = project.images.length;
  const currentImage = project.images[activeImageIdx];

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveImageIdx((prev) => (prev - 1 + totalImages) % totalImages);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveImageIdx((prev) => (prev + 1) % totalImages);
  };

  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: '24px',
        overflow: 'hidden',
        backgroundColor: '#FFFFFF',
        border: '2px solid rgba(20, 33, 61, 0.14)',
        boxShadow: '0 12px 32px rgba(20, 33, 61, 0.06)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
        '&:hover': {
          transform: 'translateY(-6px)',
          borderColor: COLORS.coral,
          boxShadow: '0 20px 42px rgba(20, 33, 61, 0.13)',
        },
      }}
    >
      {/* Interactive 3-Image Stage */}
      <Box
        sx={{
          position: 'relative',
          backgroundColor: COLORS.navyDeep,
          p: { xs: 1.5, sm: 2 },
          pb: 1.5,
        }}
      >
        {/* Top Meta Bar */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 1.25,
          }}
        >
          <Chip
            label={project.category}
            size="small"
            sx={{
              height: 24,
              fontFamily: '"JetBrains Mono", monospace',
              fontWeight: 700,
              fontSize: '0.68rem',
              letterSpacing: '0.08em',
              backgroundColor: 'rgba(255, 107, 91, 0.18)',
              color: COLORS.coral,
              border: '1px solid rgba(255, 107, 91, 0.45)',
              borderRadius: '6px',
            }}
          />
          <Typography
            variant="caption"
            sx={{
              fontFamily: '"JetBrains Mono", monospace',
              fontWeight: 700,
              fontSize: '0.75rem',
              color: 'rgba(244, 237, 237, 0.72)',
            }}
          >
            0{index + 1} · {activeImageIdx + 1}/{totalImages}
          </Typography>
        </Box>

        {/* Main 16:9 Image Viewport */}
        <Box
          onClick={() => onOpenLightbox(project, activeImageIdx)}
          sx={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 9',
            borderRadius: '14px',
            overflow: 'hidden',
            backgroundColor: '#0A1222',
            border: '1px solid rgba(244, 237, 237, 0.14)',
            cursor: 'zoom-in',
            '&:hover .zoom-chip': {
              opacity: 1,
            },
          }}
        >
          <Box
            component="img"
            src={currentImage.src}
            alt={`${project.title} - ${currentImage.label}`}
            loading="lazy"
            decoding="async"
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block',
              ...(project.blurImages && {
                filter: 'blur(6px)',
                transform: 'scale(1.04)',
              }),
            }}
          />

          {project.blurImages && (
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                display: 'grid',
                placeItems: 'center',
                backgroundColor: 'rgba(13, 23, 43, 0.28)',
                pointerEvents: 'none',
              }}
            >
              <Chip
                label="WORK IN PROGRESS"
                size="small"
                sx={{
                  fontFamily: '"JetBrains Mono", monospace',
                  fontWeight: 800,
                  fontSize: '0.72rem',
                  letterSpacing: '0.12em',
                  backgroundColor: 'rgba(20, 33, 61, 0.9)',
                  color: COLORS.coral,
                  border: `1.5px solid ${COLORS.coral}`,
                  borderRadius: '8px',
                }}
              />
            </Box>
          )}

          {/* Prev / Next Overlay Arrows */}
          <IconButton
            aria-label={`Previous screenshot for ${project.title}`}
            onClick={handlePrev}
            size="small"
            sx={{
              position: 'absolute',
              left: 8,
              top: '50%',
              transform: 'translateY(-50%)',
              backgroundColor: 'rgba(20, 33, 61, 0.84)',
              color: COLORS.cream,
              border: '1px solid rgba(244, 237, 237, 0.25)',
              '&:hover': {
                backgroundColor: COLORS.coral,
                color: COLORS.navy,
              },
            }}
          >
            <ChevronLeftRoundedIcon fontSize="small" />
          </IconButton>

          <IconButton
            aria-label={`Next screenshot for ${project.title}`}
            onClick={handleNext}
            size="small"
            sx={{
              position: 'absolute',
              right: 8,
              top: '50%',
              transform: 'translateY(-50%)',
              backgroundColor: 'rgba(20, 33, 61, 0.84)',
              color: COLORS.cream,
              border: '1px solid rgba(244, 237, 237, 0.25)',
              '&:hover': {
                backgroundColor: COLORS.coral,
                color: COLORS.navy,
              },
            }}
          >
            <ChevronRightRoundedIcon fontSize="small" />
          </IconButton>

          {/* Current Slide Label & Zoom Hint */}
          <Box
            sx={{
              position: 'absolute',
              left: 10,
              right: 10,
              bottom: 10,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              pointerEvents: 'none',
            }}
          >
            <Chip
              label={currentImage.label}
              size="small"
              sx={{
                height: 22,
                fontSize: '0.68rem',
                fontWeight: 700,
                backgroundColor: 'rgba(13, 23, 43, 0.88)',
                color: COLORS.cream,
                border: '1px solid rgba(244, 237, 237, 0.2)',
                borderRadius: '6px',
              }}
            />
            <Box
              className="zoom-chip"
              sx={{
                width: 28,
                height: 28,
                borderRadius: '8px',
                display: 'grid',
                placeItems: 'center',
                backgroundColor: 'rgba(255, 107, 91, 0.92)',
                color: COLORS.navy,
                opacity: 0.88,
                transition: 'opacity 0.2s ease',
              }}
            >
              <ZoomInRoundedIcon sx={{ fontSize: 17 }} />
            </Box>
          </Box>
        </Box>

        {/* 3 Clickable Thumbnail Previews */}
        <Grid container spacing={1} sx={{ mt: 1 }}>
          {project.images.map((img, idx) => {
            const isSelected = idx === activeImageIdx;
            return (
              <Grid key={img.label} size={{ xs: 4 }}>
                <Box
                  component="button"
                  type="button"
                  aria-label={`View ${img.label}`}
                  onClick={() => setActiveImageIdx(idx)}
                  sx={{
                    width: '100%',
                    p: 0,
                    aspectRatio: '16 / 9',
                    borderRadius: '9px',
                    overflow: 'hidden',
                    backgroundColor: '#0A1222',
                    border: isSelected
                      ? `2px solid ${COLORS.coral}`
                      : '1.5px solid rgba(244, 237, 237, 0.16)',
                    opacity: isSelected ? 1 : 0.65,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      opacity: 1,
                      borderColor: COLORS.coral,
                    },
                  }}
                >
                  <Box
                    component="img"
                    src={img.src}
                    alt={img.label}
                    loading="lazy"
                    decoding="async"
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      ...(project.blurImages && {
                        filter: 'blur(3.5px)',
                        transform: 'scale(1.06)',
                      }),
                    }}
                  />
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Box>

      {/* Project Info Body */}
      <Box
        sx={{
          p: { xs: 2.5, sm: 3 },
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Box>
          <Typography
            variant="h5"
            sx={{
              fontFamily: '"Space Grotesk", sans-serif',
              fontWeight: 700,
              fontSize: { xs: '1.28rem', sm: '1.42rem' },
              color: COLORS.navy,
              lineHeight: 1.2,
            }}
          >
            {project.title}
          </Typography>
          <Typography
            variant="subtitle2"
            sx={{
              fontFamily: '"JetBrains Mono", monospace',
              fontWeight: 700,
              fontSize: '0.78rem',
              color: COLORS.coral,
              mt: 0.35,
              mb: 1.5,
            }}
          >
            {project.subtitle}
          </Typography>

          <Box sx={{ position: 'relative', mb: 0.75 }}>
            <Collapse
              in={expanded}
              collapsedSize={72}
              timeout={400}
              easing="cubic-bezier(0.22, 1, 0.36, 1)"
            >
              <Typography
                variant="body2"
                sx={{
                  fontSize: '0.93rem',
                  lineHeight: 1.72,
                  color: 'rgba(20, 33, 61, 0.82)',
                  mb:
                    project.statusNote ||
                    project.teamContributions ||
                    project.designSystem ||
                    project.features
                      ? 2
                      : 0.5,
                }}
              >
                {project.description}
              </Typography>

              {project.statusNote && (
                <Box
                  sx={{
                    mb: 1.75,
                    px: 1.5,
                    py: 1,
                    borderRadius: '10px',
                    backgroundColor: 'rgba(255, 107, 91, 0.12)',
                    border: '1px solid rgba(255, 107, 91, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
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
                      fontWeight: 700,
                      fontSize: '0.78rem',
                      color: COLORS.navy,
                      lineHeight: 1.45,
                    }}
                  >
                    {project.statusNote}
                  </Typography>
                </Box>
              )}

              {/* Team Contributions (when present) */}
              {project.teamContributions && (
                <Box
                  sx={{
                    mb: 1.5,
                    p: 1.75,
                    borderRadius: '14px',
                    backgroundColor: COLORS.cream,
                    borderLeft: `3.5px solid ${COLORS.coral}`,
                  }}
                >
                  <Stack direction="row" spacing={0.85} sx={{ alignItems: 'center', mb: 1 }}>
                    <GroupsRoundedIcon sx={{ fontSize: 18, color: COLORS.coral }} />
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontWeight: 800,
                        fontSize: '0.7rem',
                        letterSpacing: '0.08em',
                        color: COLORS.navy,
                        textTransform: 'uppercase',
                      }}
                    >
                      Team Contributions
                    </Typography>
                  </Stack>
                  <Stack spacing={0.75}>
                    {project.teamContributions.map((item) => (
                      <Typography
                        key={item.member}
                        variant="caption"
                        sx={{
                          display: 'block',
                          fontSize: '0.82rem',
                          lineHeight: 1.5,
                          color: 'rgba(20, 33, 61, 0.84)',
                        }}
                      >
                        <Box component="span" sx={{ fontWeight: 800, color: COLORS.navy }}>
                          {item.member}:
                        </Box>{' '}
                        {item.role}
                      </Typography>
                    ))}
                  </Stack>
                </Box>
              )}

              {/* Design System & Visual Identity (when present) */}
              {project.designSystem && (
                <Box
                  sx={{
                    mb: 1.5,
                    p: 1.75,
                    borderRadius: '14px',
                    backgroundColor: COLORS.cream,
                    borderLeft: `3.5px solid ${COLORS.coral}`,
                  }}
                >
                  <Stack direction="row" spacing={0.85} sx={{ alignItems: 'center', mb: 1 }}>
                    <PaletteRoundedIcon sx={{ fontSize: 18, color: COLORS.coral }} />
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontWeight: 800,
                        fontSize: '0.7rem',
                        letterSpacing: '0.08em',
                        color: COLORS.navy,
                        textTransform: 'uppercase',
                      }}
                    >
                      Design System & Visual Identity
                    </Typography>
                  </Stack>
                  <Stack spacing={0.8}>
                    {project.designSystem.map((item) => (
                      <Stack
                        key={item.label}
                        direction="row"
                        spacing={1}
                        sx={{ alignItems: 'flex-start' }}
                      >
                        {item.swatch && (
                          <Box
                            sx={{
                              width: 12,
                              height: 12,
                              mt: 0.45,
                              flexShrink: 0,
                              borderRadius: '3px',
                              backgroundColor: item.swatch,
                              border: '1px solid rgba(20, 33, 61, 0.3)',
                            }}
                          />
                        )}
                        <Typography
                          variant="caption"
                          sx={{
                            display: 'block',
                            fontSize: '0.82rem',
                            lineHeight: 1.5,
                            color: 'rgba(20, 33, 61, 0.84)',
                          }}
                        >
                          <Box component="span" sx={{ fontWeight: 800, color: COLORS.navy }}>
                            {item.label}:
                          </Box>{' '}
                          {item.detail}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </Box>
              )}

              {/* Key Features (when present) */}
              {project.features && (
                <Box
                  sx={{
                    mb: 1,
                    p: 1.75,
                    borderRadius: '14px',
                    backgroundColor: COLORS.cream,
                    borderLeft: `3.5px solid ${COLORS.coral}`,
                  }}
                >
                  <Stack direction="row" spacing={0.85} sx={{ alignItems: 'center', mb: 1 }}>
                    <AutoAwesomeRoundedIcon sx={{ fontSize: 18, color: COLORS.coral }} />
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontWeight: 800,
                        fontSize: '0.7rem',
                        letterSpacing: '0.08em',
                        color: COLORS.navy,
                        textTransform: 'uppercase',
                      }}
                    >
                      Key Features
                    </Typography>
                  </Stack>
                  <Stack spacing={0.75}>
                    {project.features.map((item) => (
                      <Typography
                        key={item.label}
                        variant="caption"
                        sx={{
                          display: 'block',
                          fontSize: '0.82rem',
                          lineHeight: 1.5,
                          color: 'rgba(20, 33, 61, 0.84)',
                        }}
                      >
                        <Box component="span" sx={{ fontWeight: 800, color: COLORS.navy }}>
                          {item.label}:
                        </Box>{' '}
                        {item.detail}
                      </Typography>
                    ))}
                  </Stack>
                </Box>
              )}
            </Collapse>

            <Box
              aria-hidden="true"
              sx={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                height: 26,
                background:
                  'linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 95%)',
                opacity: expanded ? 0 : 1,
                transition: 'opacity 0.25s ease',
                pointerEvents: 'none',
              }}
            />
          </Box>

          <Button
            size="small"
            onClick={() => setExpanded((prev) => !prev)}
            endIcon={
              <ExpandMoreRoundedIcon
                fontSize="small"
                sx={{
                  transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            }
            sx={{
              mb: 1.75,
              px: 0,
              py: 0.25,
              minWidth: 'auto',
              fontSize: '0.8rem',
              fontWeight: 700,
              color: COLORS.coral,
              backgroundColor: 'transparent',
              '&:hover': {
                backgroundColor: 'transparent',
                color: COLORS.navy,
              },
            }}
          >
            {expanded ? 'Read Less' : 'Read More'}
          </Button>

          {/* Tech Stack Chips */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.85 }}>
            {project.tech.map((item) => (
              <Chip
                key={item}
                label={item}
                size="small"
                sx={{
                  height: 25,
                  fontWeight: 700,
                  fontSize: '0.72rem',
                  backgroundColor: COLORS.cream,
                  color: COLORS.navy,
                  border: '1px solid rgba(20, 33, 61, 0.14)',
                  borderRadius: '7px',
                }}
              />
            ))}
          </Box>
        </Box>

        {/* Action Links or Project Type Footer */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.25}
          sx={{
            pt: 2,
            borderTop: '1px solid rgba(20, 33, 61, 0.1)',
            alignItems: { xs: 'stretch', sm: 'center' },
          }}
        >
          {project.liveUrl && (
            <Button
              component="a"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              endIcon={<LaunchRoundedIcon fontSize="small" />}
              sx={{
                backgroundColor: COLORS.coral,
                color: COLORS.navy,
                fontWeight: 800,
                fontSize: '0.84rem',
                '&:hover': {
                  backgroundColor: COLORS.coralHover,
                  transform: 'translateY(-2px)',
                },
              }}
            >
              Live Demo
            </Button>
          )}
          {project.githubUrl && (
            <Button
              component="a"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant={project.liveUrl ? 'outlined' : 'contained'}
              startIcon={<GitHubIcon fontSize="small" />}
              sx={
                project.liveUrl
                  ? {
                      color: COLORS.navy,
                      borderColor: COLORS.navy,
                      borderWidth: 1.5,
                      fontWeight: 700,
                      fontSize: '0.84rem',
                      '&:hover': {
                        borderWidth: 1.5,
                        borderColor: COLORS.coral,
                        backgroundColor: COLORS.coralSoft,
                        transform: 'translateY(-2px)',
                      },
                    }
                  : {
                      backgroundColor: COLORS.navy,
                      color: COLORS.cream,
                      fontWeight: 700,
                      fontSize: '0.84rem',
                      '&:hover': {
                        backgroundColor: COLORS.coral,
                        color: COLORS.navy,
                        transform: 'translateY(-2px)',
                      },
                    }
              }
            >
              GitHub Source
            </Button>
          )}
          {project.projectType && !project.githubUrl && !project.liveUrl && (
            <Chip
              icon={<SportsEsportsRoundedIcon sx={{ fontSize: 18, color: `${COLORS.coral} !important` }} />}
              label={`Project Type: ${project.projectType}`}
              sx={{
                height: 36,
                px: 0.75,
                fontWeight: 700,
                fontSize: '0.82rem',
                backgroundColor: COLORS.navy,
                color: COLORS.cream,
                borderRadius: '10px',
              }}
            />
          )}
        </Stack>
      </Box>
    </Paper>
  );
}

export default function ProjectsSection() {
  const [lightbox, setLightbox] = useState({ open: false, project: null, index: 0 });

  const openLightbox = (project, index) => {
    setLightbox({ open: true, project, index });
  };

  const closeLightbox = () => {
    setLightbox((prev) => ({ ...prev, open: false }));
  };

  const stepLightbox = (delta) => {
    setLightbox((prev) => {
      if (!prev.project) return prev;
      const total = prev.project.images.length;
      return {
        ...prev,
        index: (prev.index + delta + total) % total,
      };
    });
  };

  const activeLightboxImg =
    lightbox.project && lightbox.project.images[lightbox.index];

  return (
    <Box
      id="projects"
      component="section"
      sx={{
        position: 'relative',
        backgroundColor: COLORS.cream,
        color: COLORS.navy,
        py: { xs: 8, md: 11 },
        overflow: 'hidden',
      }}
    >
      {/* Subtle Light Dot Grid */}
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
        {/* Section Header */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'flex-end' },
            gap: 2,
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
                03 · PROJECTS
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
              Featured Projects & Builds
            </Typography>
          </Box>

          <Stack
            spacing={0.85}
            sx={{ alignItems: { xs: 'flex-start', sm: 'flex-end' } }}
          >
            <Chip
              label={`Total Projects: ${PROJECT_ITEMS.length}`}
              size="small"
              sx={{
                height: 28,
                px: 0.75,
                fontFamily: '"JetBrains Mono", monospace',
                fontWeight: 800,
                fontSize: '0.76rem',
                backgroundColor: COLORS.navy,
                color: COLORS.cream,
                border: `1.5px solid ${COLORS.coral}`,
                borderRadius: '8px',
              }}
            />
            <Typography
              variant="body2"
              sx={{
                color: 'rgba(20, 33, 61, 0.72)',
                fontWeight: 500,
              }}
            >
              Click any thumbnail or screenshot to inspect full-size
            </Typography>
          </Stack>
        </Box>

        {/* Project Cards Grid */}
        <Grid container spacing={3.25} sx={{ justifyContent: 'center', alignItems: 'flex-start' }}>
          {PROJECT_ITEMS.map((project, idx) => (
            <Grid key={project.id} size={{ xs: 12, md: 6 }}>
              <ProjectCard
                project={project}
                index={idx}
                onOpenLightbox={openLightbox}
              />
            </Grid>
          ))}

          {/* Upcoming Project Card */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper
              elevation={0}
              sx={{
                height: '100%',
                minHeight: { xs: 340, md: 480 },
                p: { xs: 3, sm: 4 },
                borderRadius: '24px',
                backgroundColor: COLORS.navy,
                color: COLORS.cream,
                border: `2px dashed ${COLORS.coral}`,
                boxShadow: '0 14px 36px rgba(20, 33, 61, 0.16)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                gap: 2.25,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <Box
                aria-hidden="true"
                sx={{
                  position: 'absolute',
                  top: -70,
                  right: -70,
                  width: 210,
                  height: 210,
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle, rgba(255, 107, 91, 0.22) 0%, transparent 70%)',
                  pointerEvents: 'none',
                }}
              />

              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <Box
                  sx={{
                    width: 9,
                    height: 9,
                    borderRadius: '50%',
                    backgroundColor: COLORS.coral,
                    animation: `${coralPulse} 2s infinite`,
                  }}
                />
                <Chip
                  label="IN DEVELOPMENT · 08"
                  size="small"
                  sx={{
                    height: 24,
                    fontFamily: '"JetBrains Mono", monospace',
                    fontWeight: 700,
                    fontSize: '0.68rem',
                    letterSpacing: '0.08em',
                    backgroundColor: 'rgba(255, 107, 91, 0.18)',
                    color: COLORS.coral,
                    border: '1px solid rgba(255, 107, 91, 0.45)',
                    borderRadius: '6px',
                  }}
                />
              </Stack>

              <Box
                sx={{
                  width: 72,
                  height: 72,
                  borderRadius: '20px',
                  display: 'grid',
                  placeItems: 'center',
                  backgroundColor: COLORS.coral,
                  color: COLORS.navy,
                  boxShadow: '0 12px 28px rgba(255, 107, 91, 0.35)',
                }}
              >
                <RocketLaunchRoundedIcon sx={{ fontSize: 36 }} />
              </Box>

              <Box sx={{ maxWidth: 380 }}>
                <Typography
                  variant="h4"
                  sx={{
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontWeight: 700,
                    fontSize: { xs: '1.5rem', sm: '1.8rem' },
                    color: COLORS.cream,
                    mb: 1,
                  }}
                >
                  Next Project Is Upcoming
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    fontSize: '0.95rem',
                    lineHeight: 1.7,
                    color: COLORS.creamMuted,
                  }}
                >
                  New full-stack web apps, AI tools, and creative builds are currently in progress. Stay tuned for the next launch!
                </Typography>
              </Box>

              <Button
                variant="outlined"
                endIcon={<ArrowForwardRoundedIcon />}
                onClick={() => scrollToSection('contact')}
                sx={{
                  mt: 0.5,
                  color: COLORS.cream,
                  borderColor: COLORS.coral,
                  borderWidth: 1.5,
                  fontWeight: 700,
                  '&:hover': {
                    borderWidth: 1.5,
                    borderColor: COLORS.coral,
                    backgroundColor: COLORS.coral,
                    color: COLORS.navy,
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                Have an Idea? Let&apos;s Build
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* Lightbox Preview Dialog */}
      <Dialog
        open={lightbox.open}
        onClose={closeLightbox}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            backgroundColor: COLORS.navyDeep,
            color: COLORS.cream,
            borderRadius: '20px',
            border: `2px solid ${COLORS.coral}`,
            overflow: 'hidden',
          },
        }}
      >
        {lightbox.project && activeLightboxImg && (
          <DialogContent sx={{ p: { xs: 1.5, sm: 2.5 } }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 1.5,
                mb: 1.5,
              }}
            >
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontWeight: 700,
                    color: COLORS.cream,
                  }}
                >
                  {lightbox.project.title} — {activeLightboxImg.label}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    fontFamily: '"JetBrains Mono", monospace',
                    color: COLORS.coral,
                    fontWeight: 700,
                  }}
                >
                  Image {lightbox.index + 1} of {lightbox.project.images.length}
                </Typography>
              </Box>
              <IconButton
                aria-label="Close image preview"
                onClick={closeLightbox}
                sx={{
                  color: COLORS.cream,
                  border: '1px solid rgba(244, 237, 237, 0.25)',
                  '&:hover': {
                    backgroundColor: COLORS.coral,
                    color: COLORS.navy,
                  },
                }}
              >
                <CloseRoundedIcon />
              </IconButton>
            </Box>

            <Box
              sx={{
                position: 'relative',
                backgroundColor: '#070D19',
                borderRadius: '14px',
                overflow: 'hidden',
                maxHeight: '75vh',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Box
                component="img"
                src={activeLightboxImg.src}
                alt={activeLightboxImg.label}
                sx={{
                  maxWidth: '100%',
                  maxHeight: '72vh',
                  objectFit: 'contain',
                  display: 'block',
                  ...(lightbox.project.blurImages && {
                    filter: 'blur(7px)',
                  }),
                }}
              />

              <IconButton
                aria-label="Previous image"
                onClick={() => stepLightbox(-1)}
                sx={{
                  position: 'absolute',
                  left: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  backgroundColor: 'rgba(20, 33, 61, 0.85)',
                  color: COLORS.cream,
                  '&:hover': { backgroundColor: COLORS.coral, color: COLORS.navy },
                }}
              >
                <ChevronLeftRoundedIcon />
              </IconButton>

              <IconButton
                aria-label="Next image"
                onClick={() => stepLightbox(1)}
                sx={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  backgroundColor: 'rgba(20, 33, 61, 0.85)',
                  color: COLORS.cream,
                  '&:hover': { backgroundColor: COLORS.coral, color: COLORS.navy },
                }}
              >
                <ChevronRightRoundedIcon />
              </IconButton>
            </Box>
          </DialogContent>
        )}
      </Dialog>
    </Box>
  );
}
