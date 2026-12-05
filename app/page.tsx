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

import { type LogoItem } from '@/components/ui/logo-loop';

import PageContainer from '@/components/ui/page-container';
import ScrollProgress from '@/components/ui/scroll-progress';

import ClickSpark from '@/components/ui/click-spark';
import SplashCursorWrapper from './components/splash-cursor-wrapper';
import LogoLoopWrapper from './components/logo-loop-wrapper';

import Hero from './components/hero';
import About from './components/about';
import Quotes from './components/quotes';
import MainSkills from './components/main-skills';
import TechStack from './components/tech-stack';
import LearningJourney from './components/learning-journey';
import Stats from './components/stats';
import Certificates from './components/certificates';
import FunFacts from './components/fun-facts';
import Contact from './components/contact';
import Footer from './components/footer';
import Navigation from '@/components/ui/navigation';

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
