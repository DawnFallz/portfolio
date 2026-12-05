import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

import ThemeToggle from './theme-toggle';
import ShareButton from './share-button';

import type { IconType } from 'react-icons';
import { SiDailydotdev, SiDiscord, SiGithub } from 'react-icons/si';
import { HiBars2, HiEllipsisVertical, HiArrowUpRight } from 'react-icons/hi2';

type LinkType = {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>> | IconType;
  name: string;
  link: string;
};

const links: LinkType[] = [
  {
    icon: SiGithub,
    name: 'GitHub',
    link: 'https://github.com/DawnFallz',
  },
  {
    icon: SiDiscord,
    name: 'Discord',
    link: 'https://discord.gg/TyTrazgJVu',
  },
  {
    icon: SiDailydotdev,
    name: 'daily.dev',
    link: 'https://dly.to/wVz4xvqpiOd',
  },
];

const iconStyle = 'h-5 w-5 m-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200';

export default function Navbar({
  onSidebarToggle,
}: {
  onSidebarToggle: () => void;
}) {
  const [openLinks, setOpenLinks] = useState<boolean>(false);

  return (
    <div className="fixed top-3 inset-x-0 flex flex-col items-center justify-center z-50">
      <nav className="flex flex-row items-center justify-center min-h-12 md:min-h-14 lg:min-h-22 px-2 bg-background shadow-xl shadow-shadow rounded-full">
        <button role="button" onClick={onSidebarToggle}>
          <HiBars2 className={cn(iconStyle)} />
        </button>

        <ShareButton
          title="DawnFallz Portfolio Share"
          url="/"
          className={cn(iconStyle)}
        />

        <Image
          src="/favicons/favicon.png"
          alt="Logo"
          width={48}
          height={48}
          className={cn(iconStyle, 'h-8! w-8! inline-block rounded-full')}
        />

        <ThemeToggle />

        <button role="button" onClick={() => setOpenLinks(!openLinks)}>
          <HiEllipsisVertical className={cn(iconStyle)} />
        </button>
      </nav>

      {openLinks && (
        <div className="flex items-end justify-end ml-60">
          <div className="flex flex-col items-start justify-center p-2 bg-background rounded-xl space-y-5 z-10">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.link}
                target="_blank"
                rel="noreferrer"
                className="flex flex-row gap-1.5 w-full"
              >
                <link.icon className="w-5 h-5" /> {link.name}
                <span className="ml-auto flex items-center">
                  <HiArrowUpRight className="ml-2" />
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
