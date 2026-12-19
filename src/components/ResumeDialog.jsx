import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import LockOpenRoundedIcon from '@mui/icons-material/LockOpenRounded';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { COLORS } from '../theme/theme';
import { RESUME_PDF } from '../data/portfolioData';

const inputSx = {
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'rgba(244, 237, 237, 0.06)',
    color: COLORS.cream,
    borderRadius: '12px',
    '& fieldset': {
      borderColor: 'rgba(244, 237, 237, 0.22)',
    },
    '&:hover fieldset': {
      borderColor: 'rgba(255, 107, 91, 0.7)',
    },
    '&.Mui-focused fieldset': {
      borderColor: COLORS.coral,
      borderWidth: '2px',
    },
  },
  '& .MuiInputLabel-root': {
    color: COLORS.creamMuted,
  },
  '& .MuiInputLabel-root.Mui-focused': {
    color: COLORS.coral,
  },
};

function encodeFormData(data) {
  return Object.keys(data)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`,
    )
    .join('&');
}

export default function ResumeDialog({ open, onClose }) {
  const [viewerName, setViewerName] = useState('');
  const [viewerEmail, setViewerEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = viewerName.trim();
    const trimmedEmail = viewerEmail.trim();
    if (!trimmedName || !trimmedEmail) return;

    setSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData({
          'form-name': 'resume-view',
          viewer_name: trimmedName,
          viewer_email: trimmedEmail,
          subject: `Resume Viewed - ${trimmedName}`,
          message: `${trimmedName} (${trimmedEmail}) is viewed your resume in my portfolio website.`,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to record resume view');
      }

      setUnlocked(true);
    } catch {
      setErrorMsg(
        'Could not verify right now. Please try again in a moment.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={unlocked ? 'md' : 'xs'}
      fullWidth
      PaperProps={{
        sx: {
          backgroundColor: COLORS.navy,
          color: COLORS.cream,
          borderRadius: '22px',
          border: `2px solid ${COLORS.coral}`,
          boxShadow: '0 24px 60px rgba(7, 13, 26, 0.65)',
          overflow: 'hidden',
        },
      }}
    >
      <DialogContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
        {/* Modal Header */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 1.5,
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
                backgroundColor: COLORS.coral,
                color: COLORS.navy,
                flexShrink: 0,
              }}
            >
              <DescriptionRoundedIcon />
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 700,
                  color: COLORS.cream,
                  lineHeight: 1.2,
                }}
              >
                {unlocked ? "Naveen M — Resume" : 'View & Download Resume'}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  fontFamily: '"JetBrains Mono", monospace',
                  color: COLORS.coral,
                  fontWeight: 600,
                }}
              >
                {unlocked ? 'Naveen Resume.pdf' : 'Enter your details to open PDF'}
              </Typography>
            </Box>
          </Stack>

          <IconButton
            aria-label="Close resume modal"
            onClick={onClose}
            sx={{
              color: COLORS.cream,
              border: '1px solid rgba(244, 237, 237, 0.22)',
              borderRadius: '10px',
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

        {!unlocked ? (
          <Box
            component="form"
            name="resume-view"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="form-name" value="resume-view" />

            <Typography
              variant="body2"
              sx={{
                color: COLORS.creamMuted,
                lineHeight: 1.65,
                mb: 2.5,
              }}
            >
              Please enter your name and email address to view and download{' '}
              <Box component="span" sx={{ color: COLORS.cream, fontWeight: 700 }}>
                Naveen Resume.pdf
              </Box>
              .
            </Typography>

            <Stack spacing={2}>
              <TextField
                fullWidth
                required
                name="viewer_name"
                label="Your Full Name"
                placeholder="Enter your name"
                value={viewerName}
                onChange={(e) => setViewerName(e.target.value)}
                sx={inputSx}
              />
              <TextField
                fullWidth
                required
                type="email"
                name="viewer_email"
                label="Your Email Address"
                placeholder="Enter your email"
                value={viewerEmail}
                onChange={(e) => setViewerEmail(e.target.value)}
                sx={inputSx}
              />
            </Stack>

            {errorMsg && (
              <Alert severity="error" sx={{ mt: 2, borderRadius: '12px' }}>
                {errorMsg}
              </Alert>
            )}

            <Button
              type="submit"
              fullWidth
              size="large"
              variant="contained"
              disabled={submitting}
              startIcon={<LockOpenRoundedIcon />}
              sx={{
                mt: 3,
                py: 1.35,
                backgroundColor: COLORS.coral,
                color: COLORS.navy,
                fontWeight: 800,
                fontSize: '0.95rem',
                '&:hover': {
                  backgroundColor: COLORS.coralHover,
                  transform: 'translateY(-2px)',
                },
                '&.Mui-disabled': {
                  backgroundColor: 'rgba(255, 107, 91, 0.45)',
                  color: COLORS.navy,
                },
              }}
            >
              {submitting ? 'Opening Resume...' : 'Continue to Resume'}
            </Button>
          </Box>
        ) : (
          <Box>
            {/* Confirmation Banner + Download / Open Buttons */}
            <Box
              sx={{
                mb: 2,
                p: 1.75,
                borderRadius: '14px',
                backgroundColor: COLORS.navyDeep,
                border: '1px solid rgba(244, 237, 237, 0.16)',
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'flex-start', sm: 'center' },
                justifyContent: 'space-between',
                gap: 1.5,
              }}
            >
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <CheckCircleRoundedIcon sx={{ color: COLORS.coral, fontSize: 20 }} />
                <Typography variant="body2" sx={{ color: COLORS.cream, fontWeight: 600 }}>
                  Thanks, {viewerName.trim()}! Resume is ready.
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
                <Button
                  component="a"
                  href={RESUME_PDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                  variant="outlined"
                  endIcon={<OpenInNewRoundedIcon fontSize="small" />}
                  sx={{
                    color: COLORS.cream,
                    borderColor: 'rgba(244, 237, 237, 0.35)',
                    fontWeight: 700,
                    '&:hover': {
                      borderColor: COLORS.coral,
                      backgroundColor: COLORS.coralSoft,
                    },
                  }}
                >
                  Open PDF
                </Button>
                <Button
                  component="a"
                  href={RESUME_PDF}
                  download="Naveen Resume.pdf"
                  size="small"
                  variant="contained"
                  startIcon={<DownloadRoundedIcon fontSize="small" />}
                  sx={{
                    backgroundColor: COLORS.coral,
                    color: COLORS.navy,
                    fontWeight: 800,
                    '&:hover': {
                      backgroundColor: COLORS.coralHover,
                    },
                  }}
                >
                  Download PDF
                </Button>
              </Stack>
            </Box>

            {/* Inline PDF Preview */}
            <Box
              sx={{
                width: '100%',
                height: { xs: 380, sm: 500 },
                borderRadius: '14px',
                overflow: 'hidden',
                backgroundColor: COLORS.cream,
                border: '1px solid rgba(244, 237, 237, 0.2)',
              }}
            >
              <Box
                component="iframe"
                title="Naveen M Resume"
                src={RESUME_PDF}
                sx={{
                  width: '100%',
                  height: '100%',
                  border: 'none',
                  display: 'block',
                }}
              />
            </Box>

            <Box sx={{ mt: 1.5, textAlign: 'center' }}>
              <Chip
                label="Tip: Use Download PDF if your mobile browser doesn't preview PDFs inline"
                size="small"
                sx={{
                  fontSize: '0.7rem',
                  color: COLORS.creamMuted,
                  backgroundColor: 'rgba(244, 237, 237, 0.06)',
                }}
              />
            </Box>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
}
