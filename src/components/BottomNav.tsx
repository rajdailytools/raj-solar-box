import { NavLink } from 'react-router-dom';
import { Bookmark, BookOpen, Home, Layers, LayoutGrid } from 'lucide-react';

interface BottomNavProps {
  bookmarksCount?: number;
}

export function BottomNav({ bookmarksCount = 0 }: BottomNavProps) {
  const items = [
    { to: '/', label: 'Home', icon: Home, end: true },
    { to: '/tools', label: 'Tools', icon: LayoutGrid, end: false },
    { to: '/categories', label: 'Categories', icon: Layers, end: false },
    { to: '/guides', label: 'Guides', icon: BookOpen, end: false },
    { to: '/saved', label: 'Saved', icon: Bookmark, end: false, badge: bookmarksCount },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-2.5 pt-1 pb-[max(0.65rem,env(safe-area-inset-bottom))] pointer-events-none"
    >
      <div className="pointer-events-auto mx-auto max-w-md rounded-[26px] bg-gradient-to-r from-[#073B5C] via-[#063E70] to-[#0878D1] border border-[#38BDF8]/30 shadow-[0_-4px_24px_-4px_rgba(7,59,92,0.45),0_10px_28px_-6px_rgba(7,59,92,0.65)] px-1.5 py-1.5">
        <div className="grid grid-cols-5 gap-0.5">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-[20px] transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-white shadow-[0_6px_16px_-2px_rgba(124,58,237,0.7)]'
                      : 'text-white/80 hover:text-white'
                  }`
                }
              >
                <span className="relative">
                  <Icon className="w-[19px] h-[19px]" strokeWidth={2.2} />
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="absolute -top-1.5 -right-2 min-w-[14px] h-[14px] px-0.5 rounded-full bg-[#FFC928] text-[#073B5C] text-[9px] font-extrabold leading-[14px] text-center tabular-nums">
                      {item.badge > 9 ? '9+' : item.badge}
                    </span>
                  )}
                </span>
                <span className="text-[10.5px] font-bold leading-none tracking-tight">
                  {item.label}
                </span>
              </NavLink>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
