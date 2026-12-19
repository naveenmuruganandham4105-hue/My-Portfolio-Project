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
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import ZoomInRoundedIcon from '@mui/icons-material/ZoomInRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import { COLORS, fadeSlideUp } from '../theme/theme';
import { CERTIFICATE_ITEMS } from '../data/portfolioData';

function CertificateCard({ cert, index, isTopRow, onOpenLightbox }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: '24px',
        overflow: 'hidden',
        backgroundColor: COLORS.cream,
        color: COLORS.navy,
        border: '2px solid rgba(244, 237, 237, 0.92)',
        boxShadow: '0 16px 38px rgba(7, 13, 26, 0.35)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
        '&:hover': {
          transform: 'translateY(-6px)',
          borderColor: COLORS.coral,
          boxShadow: '0 22px 46px rgba(255, 107, 91, 0.2)',
          '& .cert-zoom-btn': {
            backgroundColor: COLORS.coral,
            color: COLORS.navy,
          },
          '& .cert-img': {
            transform: 'scale(1.03)',
          },
        },
      }}
    >
      {/* Certificate Image Stage */}
      <Box
        onClick={() => onOpenLightbox(index)}
        sx={{
          position: 'relative',
          backgroundColor: COLORS.navyDeep,
          p: { xs: 1.5, sm: 2 },
          cursor: 'zoom-in',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 1.25,
          }}
        >
          <Chip
            label={cert.badge}
            size="small"
            sx={{
              height: 24,
              fontFamily: '"JetBrains Mono", monospace',
              fontWeight: 700,
              fontSize: '0.66rem',
              letterSpacing: '0.07em',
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
              fontSize: '0.73rem',
              color: COLORS.creamMuted,
            }}
          >
            {cert.date}
          </Typography>
        </Box>

        <Box
          sx={{
            position: 'relative',
            width: '100%',
            aspectRatio: '1.41 / 1',
            borderRadius: '14px',
            overflow: 'hidden',
            backgroundColor: '#0A1222',
            border: '1px solid rgba(244, 237, 237, 0.2)',
          }}
        >
          <Box
            component="img"
            className="cert-img"
            src={cert.image}
            alt={cert.title}
            loading="lazy"
            decoding="async"
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              display: 'block',
              transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />

          <Box
            className="cert-zoom-btn"
            sx={{
              position: 'absolute',
              right: 10,
              bottom: 10,
              width: 32,
              height: 32,
              borderRadius: '9px',
              display: 'grid',
              placeItems: 'center',
              backgroundColor: 'rgba(20, 33, 61, 0.86)',
              color: COLORS.cream,
              border: '1px solid rgba(244, 237, 237, 0.24)',
              transition: 'all 0.22s ease',
            }}
          >
            <ZoomInRoundedIcon sx={{ fontSize: 18 }} />
          </Box>
        </Box>
      </Box>

      {/* Certificate Details */}
      <Box
        sx={{
          p: { xs: 2.25, sm: 2.75 },
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 1.75,
        }}
      >
        <Box>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start', mb: 1 }}>
            <WorkspacePremiumRoundedIcon
              sx={{
                fontSize: 22,
                color: COLORS.coral,
                mt: 0.2,
                flexShrink: 0,
              }}
            />
            <Box sx={{ minHeight: { md: 84 } }}>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 700,
                  fontSize: isTopRow ? '1.18rem' : '1.05rem',
                  lineHeight: 1.28,
                  color: COLORS.navy,
                }}
              >
                {cert.title}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  fontFamily: '"JetBrains Mono", monospace',
                  fontWeight: 700,
                  fontSize: '0.72rem',
                  color: COLORS.coral,
                  display: 'block',
                  mt: 0.35,
                }}
              >
                {cert.issuer}
              </Typography>
            </Box>
          </Stack>

          <Box sx={{ position: 'relative', mt: 1 }}>
            <Collapse
              in={expanded}
              collapsedSize={48}
              timeout={380}
              easing="cubic-bezier(0.22, 1, 0.36, 1)"
            >
              <Typography
                variant="body2"
                sx={{
                  fontSize: '0.9rem',
                  lineHeight: 1.65,
                  color: 'rgba(20, 33, 61, 0.82)',
                }}
              >
                {cert.description}
              </Typography>
            </Collapse>
            <Box
              aria-hidden="true"
              sx={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                height: 22,
                background:
                  'linear-gradient(180deg, rgba(244, 237, 237, 0) 0%, #F4EDED 95%)',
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
              mt: 0.6,
              px: 0,
              py: 0.25,
              minWidth: 'auto',
              fontSize: '0.78rem',
              fontWeight: 700,
              color: COLORS.coral,
              backgroundColor: 'transparent',
              '&:hover': {
                backgroundColor: 'transparent',
                color: COLORS.navy,
              },
            }}
          >
            {expanded ? 'Show Less' : 'Read More'}
          </Button>
        </Box>

        {/* Footer Action */}
        <Box
          sx={{
            pt: 1.5,
            borderTop: '1px solid rgba(20, 33, 61, 0.12)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
            <VerifiedRoundedIcon sx={{ fontSize: 17, color: COLORS.coral }} />
            <Typography
              variant="caption"
              sx={{
                fontWeight: 700,
                color: COLORS.navy,
              }}
            >
              Verified Credential
            </Typography>
          </Stack>

          <Button
            size="small"
            onClick={() => onOpenLightbox(index)}
            endIcon={<ZoomInRoundedIcon fontSize="small" />}
            sx={{
              px: 1.5,
              py: 0.5,
              fontSize: '0.78rem',
              fontWeight: 700,
              backgroundColor: COLORS.navy,
              color: COLORS.cream,
              borderRadius: '8px',
              '&:hover': {
                backgroundColor: COLORS.coral,
                color: COLORS.navy,
              },
            }}
          >
            View
          </Button>
        </Box>
      </Box>
    </Paper>
  );
}

export default function CertificatesSection() {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const isOpen = lightboxIdx !== null;
  const activeCert = isOpen ? CERTIFICATE_ITEMS[lightboxIdx] : null;
  const total = CERTIFICATE_ITEMS.length;

  const stepLightbox = (delta) => {
    setLightboxIdx((prev) => (prev === null ? 0 : (prev + delta + total) % total));
  };

  return (
    <Box
      id="certificates"
      component="section"
      sx={{
        position: 'relative',
        backgroundColor: COLORS.navy,
        color: COLORS.cream,
        py: { xs: 8, md: 11 },
        overflow: 'hidden',
      }}
    >
      {/* Subtle Dot Pattern */}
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
          top: '12%',
          right: '-10%',
          width: { xs: 260, md: 400 },
          height: { xs: 260, md: 400 },
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255, 107, 91, 0.16) 0%, transparent 70%)',
          filter: 'blur(42px)',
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
                04 · CERTIFICATES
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
              Certifications & Training
            </Typography>
          </Box>

          <Typography
            variant="body2"
            sx={{
              color: COLORS.creamMuted,
              fontWeight: 500,
            }}
          >
            Click any certificate to inspect full-screen
          </Typography>
        </Box>

        {/* Balanced 2 + 3 Bento Certificate Grid */}
        <Grid container spacing={3} sx={{ alignItems: 'flex-start' }}>
          {CERTIFICATE_ITEMS.map((cert, idx) => {
            const isTopRow = idx < 2;
            return (
              <Grid
                key={cert.id}
                size={{
                  xs: 12,
                  md: isTopRow ? 6 : 4,
                }}
              >
                <CertificateCard
                  cert={cert}
                  index={idx}
                  isTopRow={isTopRow}
                  onOpenLightbox={setLightboxIdx}
                />
              </Grid>
            );
          })}
        </Grid>
      </Container>

      {/* Fullscreen Certificate Lightbox Dialog */}
      <Dialog
        open={isOpen}
        onClose={() => setLightboxIdx(null)}
        maxWidth="md"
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
        {activeCert && (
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
                    fontSize: { xs: '1rem', sm: '1.2rem' },
                    color: COLORS.cream,
                  }}
                >
                  {activeCert.title}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    fontFamily: '"JetBrains Mono", monospace',
                    color: COLORS.coral,
                    fontWeight: 700,
                  }}
                >
                  {activeCert.issuer} · {lightboxIdx + 1} of {total}
                </Typography>
              </Box>
              <IconButton
                aria-label="Close certificate preview"
                onClick={() => setLightboxIdx(null)}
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
                backgroundColor: '#0A1222',
                borderRadius: '14px',
                overflow: 'hidden',
                maxHeight: '75vh',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Box
                component="img"
                src={activeCert.image}
                alt={activeCert.title}
                sx={{
                  maxWidth: '100%',
                  maxHeight: '72vh',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />

              <IconButton
                aria-label="Previous certificate"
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
                aria-label="Next certificate"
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
