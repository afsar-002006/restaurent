import { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useLenis } from './hooks/useLenis';
import { ThemeProvider } from './context/ThemeContext';
import CustomCursor from './components/common/CustomCursor';
import Preloader from './components/common/Preloader';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import MobileBookingBar from './components/common/MobileBookingBar';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import CulturalOrderPage from './pages/CulturalOrderPage';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import ReservationsPage from './pages/ReservationsPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/order" element={<CulturalOrderPage />} />
          <Route path="/feast" element={<CulturalOrderPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/reservations" element={<ReservationsPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

function MainLayout() {
  useLenis();

  return (
    <div className="flex flex-col min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] overflow-x-clip theme-transition">
      <CustomCursor />
      <Navbar />
      <AnimatedRoutes />
      <Footer />
      <MobileBookingBar />
    </div>
  );
}

export default function App() {
  const [preloaderComplete, setPreloaderComplete] = useState<boolean>(() => {
    // Check if user already saw preloader in this session
    return sessionStorage.getItem('aurelia_preloader_viewed') === 'true';
  });

  const handlePreloaderDone = () => {
    sessionStorage.setItem('aurelia_preloader_viewed', 'true');
    setPreloaderComplete(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <BrowserRouter>
          {!preloaderComplete && <Preloader onComplete={handlePreloaderDone} />}
          <MainLayout />
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
}
