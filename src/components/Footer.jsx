import React from 'react';
import {
  Box,
  Button,
  Container,
  Divider,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import KeyboardArrowUpRoundedIcon from '@mui/icons-material/KeyboardArrowUpRounded';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import { COLORS } from '../theme/theme';
import { BRAND_ICON, CONTACT_INFO, NAV_ITEMS, PORTFOLIO_TITLE } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';

const CURRENT_YEAR = new Date().getFullYear();

const SOCIAL_ICONS = {
  LinkedIn: <LinkedInIcon fontSize="small" />,
  GitHub: <GitHubIcon fontSize="small" />,
  Instagram: <InstagramIcon fontSize="small" />,
};

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: COLORS.navyDeep,
        color: COLORS.cream,
        borderTop: `3px solid ${COLORS.coral}`,
        pt: { xs: 5, md: 6 },
        pb: { xs: 3.5, md: 4 },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', md: 'center' },
            gap: 3,
            pb: 3.5,
          }}
        >
          {/* Brand Summary */}
          <Box>
            <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', mb: 1 }}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '9px',
                  overflow: 'hidden',
                  backgroundColor: COLORS.cream,
                  border: `2px solid ${COLORS.coral}`,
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
                  fontWeight: 700,
                  color: COLORS.cream,
                }}
              >
                {PORTFOLIO_TITLE}
                <Box component="span" sx={{ color: COLORS.coral }}>
                  .
                </Box>
              </Typography>
            </Stack>
            <Typography variant="body2" sx={{ color: COLORS.creamMuted, maxWidth: 380 }}>
              Built by Naveen M · BCA Graduate, Web Developer & Creative Designer.
            </Typography>
          </Box>

          {/* Quick Section Links */}
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 0.75,
              width: { xs: '100%', md: 'auto' },
            }}
          >
            {NAV_ITEMS.map((item) => (
              <Button
                key={item.id}
                size="small"
                onClick={() => scrollToSection(item.id)}
                sx={{
                  px: 1.35,
                  py: 0.6,
                  color: COLORS.creamMuted,
                  fontWeight: 600,
                  fontSize: '0.84rem',
                  '&:hover': {
                    color: COLORS.coral,
                    backgroundColor: 'rgba(244, 237, 237, 0.06)',
                  },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          {/* Socials & Back to Top */}
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            {CONTACT_INFO.socials.map((social) => (
              <IconButton
                key={social.label}
                component="a"
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                sx={{
                  color: COLORS.cream,
                  backgroundColor: 'rgba(244, 237, 237, 0.07)',
                  border: '1px solid rgba(244, 237, 237, 0.16)',
                  '&:hover': {
                    backgroundColor: COLORS.coral,
                    color: COLORS.navy,
                    borderColor: COLORS.coral,
                  },
                }}
              >
                {SOCIAL_ICONS[social.label]}
              </IconButton>
            ))}
            <IconButton
              component="a"
              href={`mailto:${CONTACT_INFO.email}`}
              aria-label="Email Naveen M"
              sx={{
                color: COLORS.cream,
                backgroundColor: 'rgba(244, 237, 237, 0.07)',
                border: '1px solid rgba(244, 237, 237, 0.16)',
                '&:hover': {
                  backgroundColor: COLORS.coral,
                  color: COLORS.navy,
                  borderColor: COLORS.coral,
                },
              }}
            >
              <EmailRoundedIcon fontSize="small" />
            </IconButton>
            <IconButton
              aria-label="Back to top"
              onClick={() => scrollToSection('home')}
              sx={{
                ml: 0.5,
                backgroundColor: COLORS.coral,
                color: COLORS.navy,
                '&:hover': {
                  backgroundColor: COLORS.coralHover,
                  transform: 'translateY(-2px)',
                },
              }}
            >
              <KeyboardArrowUpRoundedIcon />
            </IconButton>
          </Stack>
        </Box>

        <Divider sx={{ borderColor: 'rgba(244, 237, 237, 0.12)' }} />

        <Box
          sx={{
            pt: 2.5,
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <Typography variant="caption" sx={{ color: COLORS.creamMuted }}>
            © {CURRENT_YEAR} Naveen M. All rights reserved.
          </Typography>
          <Typography
            variant="caption"
            sx={{
              fontFamily: '"JetBrains Mono", monospace',
              color: COLORS.coral,
              fontWeight: 600,
            }}
          >
            Chennai, Tamil Nadu, India
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
