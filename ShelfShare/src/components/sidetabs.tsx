'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const tabs = [
  { href: '/', label: 'Library', color: 'bg-brand-blue' },
  { href: '/add', label: 'Add Book', color: 'bg-brand-green' },
  { href: '/detail', label: 'Detail', color: 'bg-brand-orange' },
  { href: '/profile', label: 'Profile', color: 'bg-brand-blue' },
  { href: '/friends', label: 'Friends', color: 'bg-brand-green' },
  { href: '/tbr', label: 'Shared TBR', color: 'bg-brand-orange' },
];

export function SideTabs() {
  const pathname = usePathname();
  return (
    <aside className="hidden md:flex h-full w-28 border-r border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-black/20 backdrop-blur-sm">
      <div className="h-full flex flex-col items-stretch w-full">
        {tabs.map((t) => {
          const active = pathname === t.href || (t.href !== '/' && pathname.startsWith(t.href));
          return (
            <Link key={t.href} href={t.href} className="relative group flex-1 flex items-center justify-center px-2">
              <div className={`absolute right-[-14px] top-1/2 -translate-y-1/2 w-7 h-20 rounded-r-xl ${t.color} shadow-tab`} />
              <span className={`rotate-[-90deg] text-sm font-medium tracking-wide ${active ? 'text-gray-900 dark:text-gray-50' : 'text-gray-600 dark:text-gray-300'}`}>
                {t.label}
              </span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}

export function TabsMobile() {
  const pathname = usePathname();
  return (
    <div className="md:hidden flex items-center gap-2 p-2 border-b border-gray-200 dark:border-gray-800 overflow-x-auto">
      {tabs.map((t) => {
        const active = pathname === t.href || (t.href !== '/' && pathname.startsWith(t.href));
        return (
          <Link key={t.href} href={t.href} className={`shrink-0 px-3 py-1.5 rounded-full text-sm border ${active ? 'border-gray-900 dark:border-gray-100' : 'border-gray-300 dark:border-gray-700'}`}>
            {t.label}
          </Link>
        );
      })}
    </div>
  );
}