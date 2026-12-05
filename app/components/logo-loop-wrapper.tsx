'use client';

import { useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';

import LogoLoop, { type LogoItem } from '@/components/ui/logo-loop';

export default function LogoLoopWrapper({
  techLogos,
}: {
  techLogos: LogoItem[];
}) {
  const { resolvedTheme } = useTheme();

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  if (!mounted || !resolvedTheme) return;

  return (
    <LogoLoop
      logos={techLogos}
      speed={100}
      direction="right"
      logoHeight={60}
      gap={50}
      hoverSpeed={0}
      scaleOnHover
      fadeOut
      fadeOutColor={resolvedTheme === 'dark' ? '#121212' : '#FFFFFF'}
      ariaLabel="Tech Stack Logos"
    />
  );
}
