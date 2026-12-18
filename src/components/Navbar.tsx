import React, { useState } from 'react';
import {
  BookOpen,
  Compass,
  Feather,
  Home,
  Menu,
  MessageCircleHeart,
  User,
  X,
} from 'lucide-react';
import type { PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  isSignedIn: boolean;
  penName?: string;
}

const DESKTOP_NAV: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'explore', label: 'Stories' },
  { id: 'share', label: 'Share' },
  { id: 'companion', label: 'AI Chat' },
  { id: 'membership', label: 'Membership' },
];

const MORE_DRAWER_LINKS: Array<{ id: PageId; label: string; subtitle: string }> = [
  { id: 'membership', label: 'Membership', subtitle: 'Private sanctuary access & upcoming tiers' },
  { id: 'profile', label: 'User Profile', subtitle: 'Pen name, saved stories & reflections' },
  { id: 'auth', label: 'Login & Signup', subtitle: 'Private Google sign-in & 18+ verification' },
  { id: 'about', label: 'About Us', subtitle: 'The philosophy behind LOVIA Talk & DESIRE SPACE' },
  { id: 'contact', label: 'Contact Us', subtitle: 'Support, moderation & member inquiries' },
  { id: 'privacy', label: 'Privacy Policy', subtitle: 'Anonymity guarantees & data isolation' },
  { id: 'terms', label: 'Terms & Conditions', subtitle: '18+ eligibility & community standards' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  isSignedIn,
  penName,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNav = (page: PageId) => {
    setDrawerOpen(false);
    onNavigate(page);
  };

  return (
    <>
      {/* Desktop & Mobile Top Header — Strict 3-Zone Contract */}
      <header className="md:sticky md:top-0 z-40 w-full bg-[#08070B]/90 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark (Single Text Element) */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="font-display text-2xl font-semibold tracking-tight text-white hover:text-purple-200 transition-colors whitespace-nowrap shrink-0 min-h-[44px] flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded-lg px-1"
          >
            LOVIA Talk
          </button>

          {/* Zone 2: 5 Concise Single-Line Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {DESKTOP_NAV.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors min-h-[44px] flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded ${
                    active
                      ? 'text-purple-300'
                      : 'text-[#A19EB3] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1.5 left-0 right-0 h-[1.5px] bg-purple-400 rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            {isSignedIn ? (
              <button
                type="button"
                onClick={() => handleNav('profile')}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#171422] hover:bg-[#211C31] border border-purple-400/25 text-sm font-medium text-purple-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              >
                <User className="w-4 h-4 text-purple-300 shrink-0" />
                <span className="max-w-[110px] truncate">{penName || 'Profile'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleNav('auth')}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Thumb-Zone Navigation Bar (<= 15% Viewport Height) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0D0B14]/95 backdrop-blur-md border-t border-white/[0.08] pb-safe"
      >
        <div className="grid grid-cols-5 items-center h-14 px-1">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
              currentPage === 'home' ? 'text-purple-400' : 'text-[#A19EB3]'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px] font-medium tracking-tight">Home</span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('explore')}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
              currentPage === 'explore' ? 'text-purple-400' : 'text-[#A19EB3]'
            }`}
          >
            <Compass className="w-5 h-5" />
            <span className="text-[10px] font-medium tracking-tight">Stories</span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('share')}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
              currentPage === 'share' ? 'text-purple-400' : 'text-[#A19EB3]'
            }`}
          >
            <Feather className="w-5 h-5" />
            <span className="text-[10px] font-medium tracking-tight">Share</span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('companion')}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
              currentPage === 'companion' ? 'text-purple-400' : 'text-[#A19EB3]'
            }`}
          >
            <MessageCircleHeart className="w-5 h-5" />
            <span className="text-[10px] font-medium tracking-tight">AI Chat</span>
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
              drawerOpen ||
              ['membership', 'profile', 'auth', 'about', 'contact', 'privacy', 'terms'].includes(
                currentPage
              )
                ? 'text-purple-400'
                : 'text-[#A19EB3]'
            }`}
          >
            <Menu className="w-5 h-5" />
            <span className="text-[10px] font-medium tracking-tight">More</span>
          </button>
        </div>
      </nav>

      {/* Mobile Slide-Up Sheet for Secondary Pages */}
      {drawerOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end"
          role="dialog"
          aria-modal="true"
          aria-label="More pages"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-full max-h-[82vh] overflow-y-auto rounded-t-3xl bg-[#110F18] border-t border-purple-400/20 p-5 pb-8 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1.5 bg-white/20 rounded-full mx-auto" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-white font-display text-xl font-semibold">
                <BookOpen className="w-5 h-5 text-purple-400" />
                <span>Navigate LOVIA Talk</span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#A19EB3] hover:text-white hover:bg-white/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="divide-y divide-white/[0.07]">
              {MORE_DRAWER_LINKS.map((item) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className="w-full text-left py-3.5 px-2 flex items-center justify-between min-h-[56px] hover:bg-white/[0.03] rounded-xl transition-colors"
                  >
                    <div>
                      <div
                        className={`text-sm font-medium ${
                          active ? 'text-purple-300' : 'text-white'
                        }`}
                      >
                        {item.label}
                      </div>
                      <div className="text-xs text-[#A19EB3] mt-0.5">{item.subtitle}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
