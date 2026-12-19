import { createTheme, keyframes } from '@mui/material/styles';

export const COLORS = {
  navy: '#14213D',
  navyDeep: '#0D172B',
  navyElevated: '#1B2B4D',
  cream: '#F4EDED',
  creamSoft: '#FAF6F6',
  creamMuted: 'rgba(244, 237, 237, 0.78)',
  coral: '#FF6B5B',
  coralHover: '#FF5340',
  coralSoft: 'rgba(255, 107, 91, 0.14)',
};

export const floatGentle = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-8px);
  }
`;

export const fadeSlideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const fadeSlideRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(-24px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

export const scaleReveal = keyframes`
  from {
    opacity: 0;
    transform: scale(0.94) translateY(16px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
`;

export const coralPulse = keyframes`
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(255, 107, 91, 0.55);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(255, 107, 91, 0);
  }
`;

export const bounceCue = keyframes`
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(6px);
  }
  60% {
    transform: translateY(3px);
  }
`;

export const marqueeScroll = keyframes`
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
`;

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: COLORS.coral,
      light: '#FF8A7D',
      dark: '#E04E3E',
      contrastText: COLORS.navy,
    },
    secondary: {
      main: COLORS.cream,
      light: '#FFFFFF',
      dark: '#DCD0D0',
      contrastText: COLORS.navy,
    },
    background: {
      default: COLORS.navy,
      paper: COLORS.navyElevated,
    },
    text: {
      primary: COLORS.cream,
      secondary: COLORS.creamMuted,
    },
    divider: 'rgba(244, 237, 237, 0.14)',
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: {
      fontFamily: '"Space Grotesk", "Plus Jakarta Sans", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.03em',
    },
    h2: {
      fontFamily: '"Space Grotesk", "Plus Jakarta Sans", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontFamily: '"Space Grotesk", "Plus Jakarta Sans", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.015em',
    },
    button: {
      fontWeight: 700,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 14,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          paddingInline: 24,
          paddingBlock: 11,
          transition: 'all 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundImage: 'none',
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: COLORS.navyDeep,
          border: `1px solid ${COLORS.coral}`,
          color: COLORS.cream,
          fontSize: '0.78rem',
          fontWeight: 600,
          padding: '6px 12px',
          borderRadius: 8,
        },
        arrow: {
          color: COLORS.navyDeep,
        },
      },
    },
  },
});

export default theme;
