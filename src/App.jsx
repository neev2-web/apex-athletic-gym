import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProgramsSection from './components/ProgramsSection';
import FacilitiesSection from './components/FacilitiesSection';
import MembershipSection from './components/MembershipSection';
import TrainersSection from './components/TrainersSection';
import VoltImpactSection from './components/VoltImpactSection';
import GallerySection from './components/GallerySection';
import EnquirySection from './components/EnquirySection';
import FaqSection from './components/FaqSection';
import ContactFooter from './components/ContactFooter';
import PageBanner from './components/PageBanner';
import AdminDashboard from './components/AdminDashboard';
import { VoltButton } from './components/BrandMark';

const VALID_PAGES = ['home', 'about', 'programs', 'membership', 'trainers', 'contact', 'admin'];

function getPageFromPath() {
  const clean = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (VALID_PAGES.includes(clean)) return clean;
  // Backwards-compatibility if someone opens an old #/about URL
  const hashClean = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (VALID_PAGES.includes(hashClean)) return hashClean;
  return 'home';
}

const PAGE_TITLES = {
  home: 'APEX Athletic — Premium Gym & Performance Club',
  about: 'About & Facilities — APEX Athletic',
  programs: 'Training Programs & Schedule — APEX Athletic',
  membership: 'Membership Plans & Pricing — APEX Athletic',
  trainers: 'Coaches & Trainers — APEX Athletic',
  contact: 'Contact & Free Trial — APEX Athletic',
  admin: 'Admin Dashboard — APEX Athletic',
};

export default function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromPath);
  const [selectedPlan, setSelectedPlan] = useState('Premium');
  const [preselectedTrainer, setPreselectedTrainer] = useState('');
  const [prefilledNote, setPrefilledNote] = useState('');

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage] || PAGE_TITLES.home;
    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.name = 'robots';
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.content = currentPage === 'admin' ? 'noindex, nofollow' : 'index, follow';
  }, [currentPage]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(getPageFromPath());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (page) => {
    const target = VALID_PAGES.includes(page) ? page : 'home';
    setCurrentPage(target);
    const nextPath = target === 'home' ? '/' : `/${target}`;
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState({}, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToEnquiry = (pageIfNeeded = 'home') => {
    if (currentPage !== 'home' && currentPage !== 'contact' && currentPage !== 'membership') {
      navigate(pageIfNeeded);
      setTimeout(() => {
        document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenEnquiry = (plan = 'Free 7-Day Trial', note = '') => {
    setSelectedPlan(plan);
    setPrefilledNote(note);
    scrollToEnquiry('contact');
  };

  const handleSelectPlan = (planName) => {
    setSelectedPlan(planName);
    setPrefilledNote('');
    scrollToEnquiry('membership');
  };

  const handleBookTrainer = (trainerName) => {
    setSelectedPlan('Free 7-Day Trial');
    setPreselectedTrainer(trainerName);
    setPrefilledNote(`Requested intro session with ${trainerName}`);
    scrollToEnquiry('contact');
  };

  return (
    <div className="min-h-screen bg-dark-background text-dark-on-background">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        onOpenEnquiry={handleOpenEnquiry}
      />

      <main>
        {currentPage === 'home' && (
          <>
            <HeroSection onOpenEnquiry={handleOpenEnquiry} />
            <AboutSection onOpenEnquiry={handleOpenEnquiry} />
            <ProgramsSection onOpenEnquiry={handleOpenEnquiry} />
            <FacilitiesSection />
            <MembershipSection
              selectedPlan={selectedPlan}
              onSelectPlan={handleSelectPlan}
            />
            <TrainersSection onBookTrainer={handleBookTrainer} />
            <VoltImpactSection />
            <GallerySection />
            <EnquirySection
              selectedPlan={selectedPlan}
              preselectedTrainer={preselectedTrainer}
              prefilledNote={prefilledNote}
            />
            <FaqSection />
          </>
        )}

        {currentPage === 'about' && (
          <>
            <PageBanner
              eyebrow="About APEX Athletic"
              title="Built For Longevity &"
              highlight="Peak Output"
              description="Inside our 18,000 sq ft performance club—purpose-built training zones, calibrated competition hardware, and restorative recovery suites."
              image="/images/facility_floor.jpg"
              imageAlt="APEX Athletic 18,000 sq ft performance floor"
            >
              <div className="flex flex-wrap gap-3">
                <VoltButton onClick={() => handleOpenEnquiry('Free 7-Day Trial', 'Private Club Tour request')}>
                  Book Club Tour
                </VoltButton>
                <button
                  onClick={() => navigate('membership')}
                  className="rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:border-volt hover:text-volt transition-colors"
                >
                  View Membership Plans
                </button>
              </div>
            </PageBanner>
            <section className="mx-auto max-w-[1280px] px-3 pt-6 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {[
                  { num: '18,000', label: 'Sq Ft Performance Floor' },
                  { num: '14', label: 'Competition Squat Racks' },
                  { num: '24', label: 'Certified Performance Coaches' },
                  { num: '94%', label: 'Member Goal Retention' },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-[20px] bg-volt p-6 text-on-volt"
                  >
                    <p className="font-display text-4xl sm:text-5xl font-bold leading-none tabular-nums">
                      {s.num}
                    </p>
                    <p className="mt-2 text-xs sm:text-sm font-semibold text-on-volt/85">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </section>
            <AboutSection onOpenEnquiry={handleOpenEnquiry} />
            <FacilitiesSection />
            <GallerySection />
          </>
        )}

        {currentPage === 'programs' && (
          <>
            <PageBanner
              eyebrow="Training Disciplines"
              title="Structured Tracks For"
              highlight="Every Goal"
              description="Six specialized training tracks—from 1-on-1 personal coaching to small-group conditioning—engineered for progressive overload."
              image="/images/program_strength.jpg"
              imageAlt="APEX Athletic training disciplines"
            >
              <VoltButton onClick={() => handleOpenEnquiry('Free 7-Day Trial', 'Program placement assessment')}>
                Book Assessment
              </VoltButton>
            </PageBanner>
            <ProgramsSection onOpenEnquiry={handleOpenEnquiry} />
            <FacilitiesSection />
          </>
        )}

        {currentPage === 'membership' && (
          <>
            <PageBanner
              eyebrow="Membership Plans"
              title="Flexible Plans."
              highlight="Zero Lock-In."
              description="No hidden initiation fees. Pause anytime up to 60 days per year, with every tier backed by our 7-day trial guarantee."
              image="/images/program_cardio.jpg"
              imageAlt="APEX Athletic membership club floor"
            />
            <MembershipSection
              selectedPlan={selectedPlan}
              onSelectPlan={handleSelectPlan}
            />
            <EnquirySection
              selectedPlan={selectedPlan}
              preselectedTrainer={preselectedTrainer}
              prefilledNote={prefilledNote}
            />
            <FaqSection />
          </>
        )}

        {currentPage === 'trainers' && (
          <>
            <PageBanner
              eyebrow="Coaches & Trainers"
              title="Elite Coaching"
              highlight="Roster"
              description="Accredited strength coaches, sports scientists, and former collegiate athletes committed to measurable results."
              image="/images/team_trainers_card.jpg"
              imageAlt="APEX Athletic coaching roster"
            >
              <VoltButton onClick={() => handleOpenEnquiry('Free 7-Day Trial', 'Coach matching consultation')}>
                Match With A Coach
              </VoltButton>
            </PageBanner>
            <TrainersSection onBookTrainer={handleBookTrainer} />
            <VoltImpactSection />
          </>
        )}

        {currentPage === 'contact' && (
          <>
            <PageBanner
              eyebrow="Visit & Contact Us"
              title="Start Your Journey"
              highlight="Today"
              description="Book your complimentary 7-day club pass, schedule a personal training assessment, or ask our member team a question."
              image="/images/hero_gym.jpg"
              imageAlt="APEX Athletic club entrance"
            />
            <EnquirySection
              selectedPlan={selectedPlan}
              preselectedTrainer={preselectedTrainer}
              prefilledNote={prefilledNote}
            />
            <FaqSection />
          </>
        )}

        {currentPage === 'admin' && (
          <AdminDashboard onNavigate={navigate} />
        )}
      </main>

      <ContactFooter onNavigate={navigate} onOpenEnquiry={handleOpenEnquiry} />
    </div>
  );
}
