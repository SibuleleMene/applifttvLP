
import React, { Suspense, lazy } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Introduction } from './components/Introduction';
import { SocialProof } from './components/SocialProof';
import { HowItWorks } from './components/HowItWorks';
import { Footer } from './components/Footer';
import { PromoVideo } from './components/PromoVideo';
import { BackToTop } from './components/BackToTop';

// Lazy Load Below-the-Fold Components
const UserJourney = lazy(() => import('./components/UserJourney').then(module => ({ default: module.UserJourney })));
const VideoDemo = lazy(() => import('./components/VideoDemo').then(module => ({ default: module.VideoDemo })));
const Features = lazy(() => import('./components/Features').then(module => ({ default: module.Features })));
const Manifesto = lazy(() => import('./components/Manifesto').then(module => ({ default: module.Manifesto })));
const Pricing = lazy(() => import('./components/Pricing').then(module => ({ default: module.Pricing })));
const Waitlist = lazy(() => import('./components/Waitlist').then(module => ({ default: module.Waitlist })));
const VisualShowcase = lazy(() => import('./components/VisualShowcase').then(module => ({ default: module.VisualShowcase })));

const LoadingSpinner = () => (
  <div className="py-24 flex justify-center items-center">
    <div className="w-8 h-8 border-2 border-brand-orange border-t-transparent rounded-full animate-spin"></div>
  </div>
);

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-orange-100 selection:text-orange-900">
      <Navbar />
      <main>
        {/* BLOCK 1: THE HOOK (IMMERSIVE DARK THEME) */}
        <Hero />
        <PromoVideo />

        {/* BLOCK 2: THE VISION (LIGHT THEME) */}
        <Introduction />
        <SocialProof />
        
        <Suspense fallback={<LoadingSpinner />}>
           <VisualShowcase />
        </Suspense>

        <HowItWorks />
        
        {/* BLOCK 3: UTILITY & EDUCATION */}
        <Suspense fallback={<LoadingSpinner />}>
           <VideoDemo />
        </Suspense>

        <Suspense fallback={<LoadingSpinner />}>
          <UserJourney />
          <Features />
          <Manifesto />
          <Pricing />
          <Waitlist />
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
