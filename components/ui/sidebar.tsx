import Link from 'next/link';
import { cn } from '@/lib/utils';

import styles from "./sidebar.module.css";

import { FaGithub } from 'react-icons/fa';
import { HiXMark } from 'react-icons/hi2';

import Logo from './logo';

export default function Sidebar({
  isOpen,
  onToggle,
  children,
}: {
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="drawer-side z-50 overflow-visible!">
      <label
        htmlFor="sidebar-drawer"
        aria-label="close sidebar"
        className="drawer-overlay"
      />

      <aside
        className={cn(
          'flex flex-col w-64 h-dvh shadow-[12px_0_18px_-5px_oklch(0.627_0.265_303.9_/50%)] bg-sidebar border-r border-primary-accent rounded-r-2xl overflow-x-hidden',
          styles.sidebar,
          isOpen && styles.open,
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-center px-4 py-2 border-b border-primary-accent">
          <Link href="/" className="flex items-center">
            <Logo className="text-3xl" />
          </Link>

          <button
            role="button"
            className="flex items-center justify-end"
            onClick={onToggle}
          >
            <HiXMark className="h-8 w-8 text-gray-600 dark:text-gray-200" />
          </button>
        </div>

        {/* Menu */}
        <div className="overflow-y-auto sidebar-scroll">{children}</div>

        {/* Footer */}
        <div
          className="
              px-6 py-6 mt-auto
              border-t border-primary-accent
              bg-sidebar-accent
            "
        >
          <div className="flex items-center justify-between">
            <Link
              href="https://github.com/DawnFallz/portfolio"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="w-6 h-6" />
            </Link>

            <small>© {new Date().getFullYear()} DawnFallz</small>
          </div>
        </div>
      </aside>
    </div>
  );
}
