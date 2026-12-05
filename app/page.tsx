import {
  SiGithub,
  SiNeon,
  SiNetlify,
  SiNextdotjs,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si';

import { type LogoItem } from '@/components/ui/LogoLoop';

import PageContainer from '@/components/ui/PageContainer';
import ScrollProgress from '@/components/ui/ScrollProgress';

import ClickSpark from '@/components/ui/ClickSpark';
import SplashCursorWrapper from './components/SplashCursorWrapper';
import LogoLoopWrapper from './components/LogoLoopWrapper';

import Hero from './components/Hero';
import About from './components/About';
import Quotes from './components/Quotes';
import MainSkills from './components/MainSkills';
import TechStack from './components/TechStack';
import LearningJourney from './components/LearningJourney';
import Stats from './components/Stats';
import Certificates from './components/Certificates';
import FunFacts from './components/FunFacts';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Navigation from '@/components/ui/Navigation';

const techLogos: LogoItem[] = [
  {
    node: <SiReact />,
    title: 'React',
    href: 'https://react.dev',
  },
  {
    node: <SiNextdotjs />,
    title: 'Next.js',
    href: 'https://nextjs.org',
  },
  {
    node: <SiPython />,
    title: 'Python',
    href: 'https://www.python.org',
  },
  {
    node: <SiTypescript />,
    title: 'TypeScript',
    href: 'https://www.typescriptlang.org',
  },
  {
    node: <SiTailwindcss />,
    title: 'Tailwind CSS',
    href: 'https://tailwindcss.com',
  },
  {
    node: <SiGithub />,
    title: 'GitHub',
    href: 'https://github.com',
  },
  {
    node: <SiVercel />,
    title: 'Vercel',
    href: 'https://vercel.com',
  },
  {
    node: <SiNetlify />,
    title: 'Netlify',
    href: 'https://www.netlify.com',
  },
  {
    node: <SiSupabase />,
    title: 'Supabase',
    href: 'https://supabase.com',
  },
  {
    node: <SiNeon />,
    title: 'Neon',
    href: 'https://neon.tech',
  },
];

export default function Home() {
  return (
    <Navigation>
      <ClickSpark
        sparkColor="#A855F7"
        sparkSize={20}
        sparkRadius={20}
        sparkCount={10}
        duration={400}
      >
        <SplashCursorWrapper />

        <ScrollProgress />

        {/* Hero */}
        <header>
          <Hero />
        </header>

        {/* Main Content */}
        <main>
          <PageContainer className="relative z-10 space-y-20 md:space-y-40 ">
            <About />
            <Stats />
            <Quotes />

            <div>
              <p className="text-xs text-center">Tools & technologies I use:</p>

              <LogoLoopWrapper techLogos={techLogos} />
            </div>

            <MainSkills />
            <TechStack />
          </PageContainer>

          <div className="relative z-10 bg-black overflow-clip">
            <LearningJourney />
          </div>

          <PageContainer className="relative z-10 space-y-20 md:space-y-40">
            <Certificates />
            <FunFacts />
            <Contact />
          </PageContainer>
        </main>

        {/* Footer */}
        <footer>
          <Footer />
        </footer>
      </ClickSpark>
    </Navigation>
  );
}
