'use client';

import { useState } from 'react';

import Navbar from './navbar';
import Sidebar from './sidebar';
import ListItem, { type ListItems } from '@/components/primitives/list-item';

import {
  HiAcademicCap,
  HiChartBar,
  HiCodeBracket,
  HiEnvelope,
  HiHome,
  HiMap,
  HiSparkles,
  HiSquares2X2,
  HiUser,
  HiWrenchScrewdriver,
} from 'react-icons/hi2';

const menuItems: ListItems[] = [
  {
    label: 'Home',
    icon: HiHome,
    href: '/#hero',
  },
  {
    label: 'About Me',
    icon: HiUser,
    href: '/#about',
  },
  {
    label: 'Stats',
    icon: HiChartBar,
    href: '/#stats',
  },
  {
    label: 'Skills',
    icon: HiWrenchScrewdriver,
    href: '/#main-skills',
    dropdown: [
      {
        label: 'Main Skills',
        icon: HiCodeBracket,
        href: '/#main-skills',
      },
      {
        label: 'Tech Stack',
        icon: HiSquares2X2,
        href: '/#tech-stack',
      },
    ],
  },
  {
    label: 'Learning Journey',
    icon: HiMap,
    href: '/#learning-journey',
  },
  {
    label: 'Certificates',
    icon: HiAcademicCap,
    href: '/#certificates',
  },
  {
    label: 'Fun Facts',
    icon: HiSparkles,
    href: '/#fun-facts',
  },
  {
    label: 'Contact Me',
    icon: HiEnvelope,
    href: '/#contact',
  },
];

export default function Navigation({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="drawer">
        <input
          id="sidebar-drawer"
          type="checkbox"
          className="drawer-toggle"
          checked={open}
          onChange={(e) => setOpen(e.target.checked)}
        />

        <div className="drawer-content">
          <Navbar onSidebarToggle={() => setOpen(!open)} />
          {children}
        </div>

        <Sidebar isOpen={open} onToggle={() => setOpen(!open)}>
          <ListItem
            items={menuItems}
            className="transition-colors text-gray-300 hover:text-foreground"
          />
        </Sidebar>
      </div>
    </>
  );
}
