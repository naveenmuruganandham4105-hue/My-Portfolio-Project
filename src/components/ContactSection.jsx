import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import { COLORS, fadeSlideUp } from '../theme/theme';
import { CONTACT_INFO } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  phone: '',
  message: '',
};

const SOCIAL_ICONS = {
  LinkedIn: <LinkedInIcon fontSize="small" />,
  GitHub: <GitHubIcon fontSize="small" />,
  Instagram: <InstagramIcon fontSize="small" />,
};

const inputSx = {
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'rgba(244, 237, 237, 0.06)',
    color: COLORS.cream,
    borderRadius: '12px',
    '& fieldset': {
      borderColor: 'rgba(244, 237, 237, 0.2)',
    },
    '&:hover fieldset': {
      borderColor: 'rgba(255, 107, 91, 0.65)',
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

export default function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData({
          'form-name': 'contact',
          ...formData,
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setFormData(INITIAL_FORM);
      setPopupOpen(true);
    } catch {
      setErrorMsg(
        'Could not send message right now. Please email naveen.muruganandham4105@gmail.com directly.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box
      id="contact"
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
        {/* Section Heading */}
        <Box sx={{ mb: { xs: 4.5, md: 6 }, animation: `${fadeSlideUp} 0.7s ease-out both` }}>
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
              05 · CONTACT
            </Typography>
          </Stack>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', sm: '2.55rem', md: '3rem' },
              color: COLORS.navy,
              lineHeight: 1.1,
              mb: 1.5,
            }}
          >
            {CONTACT_INFO.heading}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              maxWidth: 680,
              fontSize: { xs: '0.96rem', sm: '1.04rem' },
              lineHeight: 1.75,
              color: 'rgba(20, 33, 61, 0.78)',
            }}
          >
            {CONTACT_INFO.description}
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 3.5, md: 4.5 }} sx={{ alignItems: 'stretch' }}>
          {/* Left Column: Contact Details & Socials */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack spacing={2.25} sx={{ height: '100%', justifyContent: 'space-between' }}>
              <Stack spacing={2}>
                {/* Email Card */}
                <Paper
                  component="a"
                  href={`mailto:${CONTACT_INFO.email}`}
                  elevation={0}
                  sx={{
                    p: 2.25,
                    borderRadius: '18px',
                    backgroundColor: '#FFFFFF',
                    border: '1.5px solid rgba(20, 33, 61, 0.12)',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.75,
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      transform: 'translateY(-3px)',
                      borderColor: COLORS.coral,
                      boxShadow: '0 12px 24px rgba(20, 33, 61, 0.08)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 46,
                      height: 46,
                      borderRadius: '12px',
                      display: 'grid',
                      placeItems: 'center',
                      backgroundColor: COLORS.navy,
                      color: COLORS.coral,
                      flexShrink: 0,
                    }}
                  >
                    <EmailRoundedIcon />
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontWeight: 700,
                        color: COLORS.coral,
                        textTransform: 'uppercase',
                      }}
                    >
                      Email
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 700,
                        color: COLORS.navy,
                        wordBreak: 'break-all',
                      }}
                    >
                      {CONTACT_INFO.email}
                    </Typography>
                  </Box>
                </Paper>

                {/* Phone Card */}
                <Paper
                  component="a"
                  href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                  elevation={0}
                  sx={{
                    p: 2.25,
                    borderRadius: '18px',
                    backgroundColor: '#FFFFFF',
                    border: '1.5px solid rgba(20, 33, 61, 0.12)',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.75,
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      transform: 'translateY(-3px)',
                      borderColor: COLORS.coral,
                      boxShadow: '0 12px 24px rgba(20, 33, 61, 0.08)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 46,
                      height: 46,
                      borderRadius: '12px',
                      display: 'grid',
                      placeItems: 'center',
                      backgroundColor: COLORS.navy,
                      color: COLORS.coral,
                      flexShrink: 0,
                    }}
                  >
                    <PhoneRoundedIcon />
                  </Box>
                  <Box>
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontWeight: 700,
                        color: COLORS.coral,
                        textTransform: 'uppercase',
                      }}
                    >
                      Phone
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 700, color: COLORS.navy }}
                    >
                      {CONTACT_INFO.phone}
                    </Typography>
                  </Box>
                </Paper>

                {/* Location Card */}
                <Paper
                  elevation={0}
                  sx={{
                    p: 2.25,
                    borderRadius: '18px',
                    backgroundColor: '#FFFFFF',
                    border: '1.5px solid rgba(20, 33, 61, 0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.75,
                  }}
                >
                  <Box
                    sx={{
                      width: 46,
                      height: 46,
                      borderRadius: '12px',
                      display: 'grid',
                      placeItems: 'center',
                      backgroundColor: COLORS.navy,
                      color: COLORS.coral,
                      flexShrink: 0,
                    }}
                  >
                    <LocationOnRoundedIcon />
                  </Box>
                  <Box>
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontWeight: 700,
                        color: COLORS.coral,
                        textTransform: 'uppercase',
                      }}
                    >
                      Location
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 700, color: COLORS.navy }}
                    >
                      {CONTACT_INFO.location}
                    </Typography>
                  </Box>
                </Paper>
              </Stack>

              {/* Social Links Panel */}
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  borderRadius: '20px',
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid rgba(20, 33, 61, 0.12)',
                }}
              >
                <Typography
                  variant="overline"
                  sx={{
                    fontFamily: '"JetBrains Mono", monospace',
                    fontWeight: 800,
                    fontSize: '0.72rem',
                    letterSpacing: '0.14em',
                    color: COLORS.navy,
                    display: 'block',
                    mb: 1.5,
                  }}
                >
                  Connect Online
                </Typography>

                <Stack spacing={1.15}>
                  {CONTACT_INFO.socials.map((social) => (
                    <Box
                      key={social.label}
                      component="a"
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        px: 1.5,
                        py: 1.15,
                        borderRadius: '12px',
                        textDecoration: 'none',
                        backgroundColor: COLORS.cream,
                        border: '1px solid rgba(20, 33, 61, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 1.5,
                        transition: 'all 0.22s ease',
                        '&:hover': {
                          borderColor: COLORS.coral,
                          backgroundColor: 'rgba(255, 107, 91, 0.12)',
                          transform: 'translateX(4px)',
                          '& .social-arrow': {
                            color: COLORS.coral,
                          },
                        },
                      }}
                    >
                      <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', minWidth: 0 }}>
                        <Box
                          sx={{
                            width: 34,
                            height: 34,
                            borderRadius: '9px',
                            display: 'grid',
                            placeItems: 'center',
                            backgroundColor: COLORS.navy,
                            color: COLORS.coral,
                            flexShrink: 0,
                          }}
                        >
                          {SOCIAL_ICONS[social.label]}
                        </Box>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: 700, color: COLORS.navy, lineHeight: 1.2 }}
                          >
                            {social.label}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{
                              color: 'rgba(20, 33, 61, 0.68)',
                              display: 'block',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {social.handle}
                          </Typography>
                        </Box>
                      </Stack>
                      <OpenInNewRoundedIcon
                        className="social-arrow"
                        sx={{
                          fontSize: 17,
                          color: 'rgba(20, 33, 61, 0.45)',
                          flexShrink: 0,
                          transition: 'color 0.22s ease',
                        }}
                      />
                    </Box>
                  ))}
                </Stack>
              </Paper>
            </Stack>
          </Grid>

          {/* Right Column: Netlify Contact Form */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Paper
              className="contact-form"
              elevation={0}
              sx={{
                height: '100%',
                p: { xs: 3, sm: 4 },
                borderRadius: '24px',
                backgroundColor: COLORS.navy,
                color: COLORS.cream,
                border: `2px solid ${COLORS.navyDeep}`,
                mr: { xs: '6px', sm: '10px' },
                boxShadow: { xs: '6px 6px 0px #FF6B5B', sm: '10px 10px 0px #FF6B5B' },
              }}
            >
              <Typography
                variant="h4"
                component="h2"
                sx={{
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 700,
                  fontSize: { xs: '1.5rem', sm: '1.85rem' },
                  color: COLORS.cream,
                  mb: 0.75,
                }}
              >
                Send Me a Message
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: COLORS.creamMuted, mb: 3 }}
              >
                Fill out the form below and I&apos;ll get back to you soon.
              </Typography>

              <Box
                component="form"
                name="contact"
                method="POST"
                id="contactForm"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
              >
                <input type="hidden" name="form-name" value="contact" />

                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      required
                      name="name"
                      label="Your Full Name"
                      placeholder="Your Full Name"
                      value={formData.name}
                      onChange={handleChange}
                      sx={inputSx}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      required
                      type="email"
                      name="email"
                      label="Your Email Address"
                      placeholder="Your Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      sx={inputSx}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      required
                      name="subject"
                      label="Subject"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={handleChange}
                      sx={inputSx}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      type="tel"
                      name="phone"
                      label="Phone Number (Optional)"
                      placeholder="Phone Number (Optional)"
                      value={formData.phone}
                      onChange={handleChange}
                      sx={inputSx}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      required
                      multiline
                      minRows={4}
                      name="message"
                      label="Message"
                      placeholder="Write your message..."
                      value={formData.message}
                      onChange={handleChange}
                      sx={inputSx}
                    />
                  </Grid>
                </Grid>

                {errorMsg && (
                  <Alert severity="error" sx={{ mt: 2, borderRadius: '12px' }}>
                    {errorMsg}
                  </Alert>
                )}

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={submitting}
                  endIcon={<SendRoundedIcon />}
                  sx={{
                    mt: 3,
                    width: { xs: '100%', sm: 'auto' },
                    px: 3.5,
                    py: 1.3,
                    backgroundColor: COLORS.coral,
                    color: COLORS.navy,
                    fontWeight: 800,
                    fontSize: '0.95rem',
                    boxShadow: '0 10px 26px rgba(255, 107, 91, 0.3)',
                    '&:hover': {
                      backgroundColor: COLORS.coralHover,
                      transform: 'translateY(-2px)',
                      boxShadow: '0 14px 32px rgba(255, 107, 91, 0.45)',
                    },
                    '&.Mui-disabled': {
                      backgroundColor: 'rgba(255, 107, 91, 0.45)',
                      color: COLORS.navy,
                    },
                  }}
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* Success Popup */}
      <Snackbar
        id="popup"
        className="popup"
        open={popupOpen}
        autoHideDuration={4500}
        onClose={() => setPopupOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setPopupOpen(false)}
          severity="success"
          icon={false}
          sx={{
            backgroundColor: COLORS.navyDeep,
            color: COLORS.cream,
            border: `2px solid ${COLORS.coral}`,
            borderRadius: '14px',
            fontWeight: 700,
            fontSize: '0.95rem',
            boxShadow: '0 14px 36px rgba(7, 13, 26, 0.45)',
            '& .MuiAlert-action': {
              color: COLORS.coral,
            },
          }}
        >
          ✅ Message sent successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
}
