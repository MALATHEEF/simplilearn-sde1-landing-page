import pageData from '@/data/pageData.json';
import { LandingPageData } from '@/types/type';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Clients from '@/components/Clients';
import Features from '@/components/Features';
import FooterDesignSection from '@/components/FooterDesign';
import PixelgradeSection from '@/components/Pixelgrade';
import Stats from '@/components/Stats';
import Testimonial from '@/components/Testimonial';
import Blog from '@/components/Blog';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

const data = pageData as LandingPageData;

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header data={data.header} />
      <Hero data={data.hero} />
      <Clients data={data.clients} />
      <Features data={data.features} />
      <PixelgradeSection data={data.pixelgradeSection} />
      <Stats data={data.stats} />
      <FooterDesignSection data={data.footerDesignSection} />
      <Testimonial data={data.testimonial} />
      <Blog data={data.blog} />
      <CTA data={data.cta} />
      <Footer data={data.footer} />
    </main>
  );
}
