import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTopElevator from './components/ScrollToTopElevator';
import { ScrollProvider } from './motion/ScrollProvider';
import { AppleMotionEngine, ScrollProgress, ChapterRail } from './motion/AppleExperience';
import AppleCursor from './motion/AppleCursor';
import './styles/MobileRefinements.css';
import './styles/LiquidGlass.css';

export default function AppShell({ children }) {
  return (
    <ScrollProvider>
      <div style={{ position: 'relative', minHeight: '100vh', backgroundColor: '#F7F7F5', color: '#111111' }}>
        
        {/* Ambient light canvas — static gradients only (no infinite animation,
            no blend modes) so the compositor never has to repaint it on scroll. */}
        <div
          aria-hidden="true"
          style={{
            position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
            background:
              'radial-gradient(45% 45% at 15% 5%, rgba(0, 113, 227, 0.035), transparent 70%),' +
              'radial-gradient(55% 55% at 90% 95%, rgba(0, 0, 0, 0.025), transparent 65%)',
          }}
        />

        <ScrollProgress />
        <Navbar />
        <AppleMotionEngine />
        <ChapterRail />
        <AppleCursor />

        <main style={{ position: 'relative', zIndex: 10, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          {children}
          <Footer />
        </main>

        {/* 2024 Apple VisionOS Scroll Elevator */}
        <ScrollToTopElevator />
      </div>
    </ScrollProvider>
  );
}

