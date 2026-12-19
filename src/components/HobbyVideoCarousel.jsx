import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  IconButton,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import MovieFilterRoundedIcon from '@mui/icons-material/MovieFilterRounded';
import ThreeDRotationRoundedIcon from '@mui/icons-material/ThreeDRotationRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import VolumeOffRoundedIcon from '@mui/icons-material/VolumeOffRounded';
import VolumeUpRoundedIcon from '@mui/icons-material/VolumeUpRounded';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import { COLORS } from '../theme/theme';

export default function HobbyVideoCarousel({ hobby }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [unmutedIdx, setUnmutedIdx] = useState(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const videoRefs = useRef([]);

  const isPortrait = hobby.layout === 'portrait';
  const total = hobby.videos.length;

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean);
    if (!cards.length || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    // Play only videos visible in the viewport so off-screen clips don't consume GPU/CPU.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute('data-video-idx'));
          const videoEl = videoRefs.current[idx];
          if (!videoEl) return;

          if (entry.isIntersecting) {
            videoEl.play().catch(() => {});
          } else {
            videoEl.pause();
          }
        });
      },
      {
        rootMargin: '120px 0px',
        threshold: 0.25,
      },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [hobby.videos.length]);

  const scrollToCard = (nextIdx) => {
    setActiveIndex(nextIdx);
    const track = trackRef.current;
    const card = cardRefs.current[nextIdx];
    if (track && card) {
      const targetLeft =
        card.offsetLeft - track.clientWidth / 2 + card.clientWidth / 2;
      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: 'smooth',
      });
    }
    const videoEl = videoRefs.current[nextIdx];
    if (videoEl) {
      videoEl.play().catch(() => {});
    }
  };

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + total) % total;
    scrollToCard(prevIdx);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % total;
    scrollToCard(nextIdx);
  };

  const toggleSound = (e, idx) => {
    e.stopPropagation();
    const nextUnmuted = unmutedIdx === idx ? null : idx;
    setUnmutedIdx(nextUnmuted);
    videoRefs.current.forEach((videoEl, i) => {
      if (!videoEl) return;
      videoEl.muted = i !== nextUnmuted;
    });
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2.5, sm: 3.5 },
        borderRadius: '24px',
        backgroundColor: '#FFFFFF',
        border: '1.5px solid rgba(20, 33, 61, 0.14)',
        boxShadow: '0 10px 30px rgba(20, 33, 61, 0.06)',
      }}
    >
      {/* Top Header with Title + Prev / Next Controls */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: 2,
          mb: 2.5,
        }}
      >
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: '12px',
              display: 'grid',
              placeItems: 'center',
              backgroundColor: COLORS.navy,
              color: COLORS.coral,
              flexShrink: 0,
            }}
          >
            {isPortrait ? <MovieFilterRoundedIcon /> : <ThreeDRotationRoundedIcon />}
          </Box>
          <Box>
            <Chip
              label={hobby.badge}
              size="small"
              sx={{
                height: 22,
                mb: 0.5,
                fontFamily: '"JetBrains Mono", monospace',
                fontWeight: 700,
                fontSize: '0.66rem',
                letterSpacing: '0.08em',
                backgroundColor: 'rgba(255, 107, 91, 0.14)',
                color: COLORS.coral,
                borderRadius: '6px',
              }}
            />
            <Typography
              variant="h5"
              sx={{
                fontFamily: '"Space Grotesk", sans-serif',
                fontWeight: 700,
                fontSize: { xs: '1.2rem', sm: '1.4rem' },
                color: COLORS.navy,
                lineHeight: 1.2,
              }}
            >
              {hobby.title}
            </Typography>
          </Box>
        </Stack>

        {/* Controls: Active Counter + Prev / Next Icon Buttons */}
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: 'center', alignSelf: { xs: 'flex-end', sm: 'center' } }}
        >
          <Typography
            variant="caption"
            sx={{
              fontFamily: '"JetBrains Mono", monospace',
              fontWeight: 700,
              fontSize: '0.78rem',
              color: COLORS.navy,
              px: 1.25,
              py: 0.5,
              borderRadius: '8px',
              backgroundColor: COLORS.cream,
              border: '1px solid rgba(20, 33, 61, 0.12)',
            }}
          >
            {activeIndex + 1} / {total}
          </Typography>
          <IconButton
            aria-label={`Previous video in ${hobby.title}`}
            onClick={handlePrev}
            sx={{
              width: 38,
              height: 38,
              backgroundColor: COLORS.navy,
              color: COLORS.cream,
              border: `1.5px solid ${COLORS.navy}`,
              '&:hover': {
                backgroundColor: COLORS.coral,
                color: COLORS.navy,
                borderColor: COLORS.coral,
              },
            }}
          >
            <ChevronLeftRoundedIcon />
          </IconButton>
          <IconButton
            aria-label={`Next video in ${hobby.title}`}
            onClick={handleNext}
            sx={{
              width: 38,
              height: 38,
              backgroundColor: COLORS.coral,
              color: COLORS.navy,
              border: `1.5px solid ${COLORS.coral}`,
              '&:hover': {
                backgroundColor: COLORS.coralHover,
                transform: 'translateX(2px)',
              },
            }}
          >
            <ChevronRightRoundedIcon />
          </IconButton>
        </Stack>
      </Box>

      {/* Horizontal Scrollable 1:1 Viewport-Aware Autoplaying Video Strip */}
      <Box
        ref={trackRef}
        sx={{
          display: 'flex',
          gap: { xs: 1.75, sm: 2.25 },
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          pb: 1.5,
          px: 0.25,
          scrollbarWidth: 'thin',
          scrollbarColor: `${COLORS.coral} rgba(20, 33, 61, 0.1)`,
          '&::-webkit-scrollbar': {
            height: 6,
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: 'rgba(20, 33, 61, 0.08)',
            borderRadius: '99px',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: COLORS.coral,
            borderRadius: '99px',
          },
        }}
      >
        {hobby.videos.map((video, idx) => {
          const isActive = idx === activeIndex;
          const isUnmuted = unmutedIdx === idx;
          return (
            <Box
              key={video.title}
              data-video-idx={idx}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onClick={() => scrollToCard(idx)}
              sx={{
                flex: '0 0 auto',
                width: { xs: 250, sm: 290, md: 310 },
                scrollSnapAlign: 'center',
                borderRadius: '18px',
                overflow: 'hidden',
                backgroundColor: COLORS.navyDeep,
                border: isActive
                  ? `2.5px solid ${COLORS.coral}`
                  : '2px solid rgba(20, 33, 61, 0.18)',
                boxShadow: isActive
                  ? '0 12px 28px rgba(255, 107, 91, 0.26)'
                  : '0 6px 16px rgba(20, 33, 61, 0.08)',
                cursor: 'pointer',
                transition: 'all 0.28s ease',
              }}
            >
              {/* 1:1 Square Video Viewport */}
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '1 / 1',
                  backgroundColor: '#0A1120',
                  overflow: 'hidden',
                }}
              >
                <Box
                  component="video"
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={video.src}
                  muted={!isUnmuted}
                  loop
                  playsInline
                  preload="metadata"
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    display: 'block',
                  }}
                />
              </Box>

              {/* Video Footer Bar */}
              <Box
                sx={{
                  px: 1.75,
                  py: 1,
                  backgroundColor: isActive ? COLORS.navy : COLORS.navyDeep,
                  borderTop: isActive
                    ? `2px solid ${COLORS.coral}`
                    : '1px solid rgba(244, 237, 237, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
                  <PlayArrowRoundedIcon
                    sx={{
                      fontSize: 18,
                      color: isActive ? COLORS.coral : COLORS.creamMuted,
                    }}
                  />
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 700,
                      fontSize: '0.84rem',
                      color: COLORS.cream,
                    }}
                  >
                    {video.title}
                  </Typography>
                </Stack>

                <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
                  <IconButton
                    size="small"
                    aria-label={isUnmuted ? `Mute ${video.title}` : `Unmute ${video.title}`}
                    onClick={(e) => toggleSound(e, idx)}
                    sx={{
                      p: 0.45,
                      color: isUnmuted ? COLORS.coral : 'rgba(244, 237, 237, 0.65)',
                      '&:hover': {
                        color: COLORS.coral,
                        backgroundColor: 'rgba(255, 107, 91, 0.14)',
                      },
                    }}
                  >
                    {isUnmuted ? (
                      <VolumeUpRoundedIcon sx={{ fontSize: 17 }} />
                    ) : (
                      <VolumeOffRoundedIcon sx={{ fontSize: 17 }} />
                    )}
                  </IconButton>
                  <Typography
                    variant="caption"
                    sx={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontWeight: 700,
                      fontSize: '0.68rem',
                      color: isActive ? COLORS.coral : 'rgba(244, 237, 237, 0.55)',
                    }}
                  >
                    0{idx + 1}
                  </Typography>
                </Stack>
              </Box>
            </Box>
          );
        })}
      </Box>

      {/* Dot Indicators */}
      <Stack
        direction="row"
        spacing={0.85}
        sx={{ justifyContent: 'center', alignItems: 'center', mt: 1.5, mb: 2.25 }}
      >
        {hobby.videos.map((video, idx) => {
          const isActive = idx === activeIndex;
          return (
            <Box
              key={video.title}
              component="button"
              type="button"
              aria-label={`Focus ${video.title}`}
              onClick={() => scrollToCard(idx)}
              sx={{
                width: isActive ? 24 : 8,
                height: 8,
                p: 0,
                border: 'none',
                borderRadius: '99px',
                cursor: 'pointer',
                backgroundColor: isActive ? COLORS.coral : 'rgba(20, 33, 61, 0.2)',
                transition: 'all 0.25s ease',
              }}
            />
          );
        })}
      </Stack>

      {/* Description & Channel Link Below Video Strip */}
      <Box
        sx={{
          px: { xs: 2, sm: 2.5 },
          py: 2,
          borderRadius: '14px',
          backgroundColor: COLORS.cream,
          borderLeft: `4px solid ${COLORS.coral}`,
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { xs: 'flex-start', md: 'center' },
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Typography
          variant="body1"
          sx={{
            fontSize: { xs: '0.94rem', sm: '1rem' },
            fontWeight: 500,
            lineHeight: 1.7,
            color: COLORS.navy,
            flex: 1,
          }}
        >
          {hobby.description}
        </Typography>

        {hobby.channelUrl && (
          <Button
            component="a"
            href={hobby.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            endIcon={<OpenInNewRoundedIcon fontSize="small" />}
            sx={{
              flexShrink: 0,
              backgroundColor: COLORS.navy,
              color: COLORS.cream,
              fontWeight: 700,
              fontSize: '0.84rem',
              px: 2.25,
              py: 1,
              borderRadius: '10px',
              border: `1.5px solid ${COLORS.navy}`,
              '&:hover': {
                backgroundColor: COLORS.coral,
                color: COLORS.navy,
                borderColor: COLORS.coral,
                transform: 'translateY(-2px)',
              },
            }}
          >
            {hobby.ctaLabel}
          </Button>
        )}
      </Box>
    </Paper>
  );
}
