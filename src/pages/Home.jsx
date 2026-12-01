import { useEffect } from 'react';
import { hasSeenBooking, useChat } from '../chat/ChatProvider';
import Page from '../components/Page';
import Hero from '../components/Hero';
import { CareTeam, ServicesGallery, Storefront, VisitSteps, WhyStack } from '../components/HomeSections';
import HomeShorts from '../components/HomeShorts';
import Reviews from '../components/Reviews';
import CTA from '../components/CTA';
import BlogPreview from '../components/Blog';
import BeforeAfter from '../components/BeforeAfter';
import { DualPractice, OrbitServices, ParallaxColumns, RollingGallery, VelocityText } from '../components/Showcase';

/* Opens the booking form once per visit, when the visitor has scrolled halfway through the care-team section */
function useAutoBooking() {
  const { openBooking, booking } = useChat();
  useEffect(() => {
    if (booking || hasSeenBooking()) return;
    const onScroll = () => {
      const team = document.querySelector('.m-team');
      if (!team) return;
      const r = team.getBoundingClientRect();
      if (r.top + r.height / 2 > window.innerHeight / 2) return;
      window.removeEventListener('scroll', onScroll);
      if (!hasSeenBooking()) openBooking();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [openBooking, booking]);
}

export default function Home() {
  useAutoBooking();
  return (
    <Page>
      <Hero />
      <DualPractice />
      <Storefront />
      <ServicesGallery />
      <VelocityText />
      <VisitSteps />
      <OrbitServices />
      <BeforeAfter />
      <RollingGallery />
      <CareTeam />
      <WhyStack />
      <ParallaxColumns />
      <Reviews />
      <HomeShorts />
      <BlogPreview />
      <CTA />
    </Page>
  );
}
