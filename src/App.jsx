import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import theme from './theme/theme';
import Navbar from './components/Navbar';
import HomeSection from './components/HomeSection';
import { NAV_ITEMS } from './data/portfolioData';

const loadAbout = () => import('./components/AboutSection');
const loadSkills = () => import('./components/SkillsSection');
const loadProjects = () => import('./components/ProjectsSection');
const loadCertificates = () => import('./components/CertificatesSection');
const loadContact = () => import('./components/ContactSection');
const loadFooter = () => import('./components/Footer');

const AboutSection = lazy(loadAbout);
const SkillsSection = lazy(loadSkills);
const ProjectsSection = lazy(loadProjects);
const CertificatesSection = lazy(loadCertificates);
const ContactSection = lazy(loadContact);
const Footer = lazy(loadFooter);

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    // Prefetch below-the-fold sections when browser is idle so nav jumps stay instant.
    const prefetch = () => {
      loadAbout();
      loadSkills();
      loadProjects();
      loadCertificates();
      loadContact();
      loadFooter();
    };

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(prefetch, { timeout: 1200 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timer = setTimeout(prefetch, 250);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const observeSections = () => {
      const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
      if (!sections.length) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

          if (visible.length > 0) {
            setActiveSection(visible[0].target.id);
          }
        },
        {
          rootMargin: '-25% 0px -55% 0px',
          threshold: [0.1, 0.35, 0.6],
        },
      );

      sections.forEach((sec) => observer.observe(sec));
      return observer;
    };

    let observer = observeSections();
    const retryTimer = setTimeout(() => {
      observer?.disconnect();
      observer = observeSections();
    }, 600);

    return () => {
      clearTimeout(retryTimer);
      observer?.disconnect();
    };
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          width: '100%',
          overflowX: 'clip',
          backgroundColor: 'background.default',
          color: 'text.primary',
        }}
      >
        <Navbar activeSection={activeSection} />
        <Box component="main">
          <HomeSection />
          <Suspense fallback={<Box sx={{ minHeight: 240 }} />}>
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <CertificatesSection />
            <ContactSection />
          </Suspense>
        </Box>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </Box>
    </ThemeProvider>
  );
}
