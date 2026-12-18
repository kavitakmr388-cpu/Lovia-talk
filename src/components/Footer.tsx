import React from 'react';
import type { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-white/[0.08] bg-[#060509] pb-24 md:pb-12 pt-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-3">
          <div className="font-display text-2xl font-semibold text-white">
            LOVIA Talk
          </div>
          <p className="text-sm text-[#A19EB3] leading-relaxed max-w-sm">
            Home of DESIRE SPACE — an 18+ anonymous storytelling sanctuary for honest reflections,
            relationships, non-explicit personal desires, and thoughtful AI dialogue.
          </p>
          <p className="text-xs text-[#7D7991] pt-1">
            Strictly for consenting adults (18+). Explicit sexual content and underage themes are prohibited.
          </p>
        </div>

        <div className="md:col-span-2 space-y-2.5">
          <div className="text-sm font-semibold text-purple-200">Explore</div>
          <ul className="space-y-1.5 text-sm text-[#A19EB3]">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="hover:text-white transition-colors py-1"
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('explore')}
                className="hover:text-white transition-colors py-1"
              >
                Explore Stories
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('share')}
                className="hover:text-white transition-colors py-1"
              >
                Share Your Story
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('companion')}
                className="hover:text-white transition-colors py-1"
              >
                AI Companion
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-2.5">
          <div className="text-sm font-semibold text-purple-200">Account</div>
          <ul className="space-y-1.5 text-sm text-[#A19EB3]">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('membership')}
                className="hover:text-white transition-colors py-1"
              >
                Premium Membership
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('auth')}
                className="hover:text-white transition-colors py-1"
              >
                Login &amp; Signup
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('profile')}
                className="hover:text-white transition-colors py-1"
              >
                User Profile
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-2.5">
          <div className="text-sm font-semibold text-purple-200">Trust &amp; Legal</div>
          <ul className="space-y-1.5 text-sm text-[#A19EB3]">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="hover:text-white transition-colors py-1"
              >
                About Us
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="hover:text-white transition-colors py-1"
              >
                Contact Us
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="hover:text-white transition-colors py-1"
              >
                Privacy Policy
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('terms')}
                className="hover:text-white transition-colors py-1"
              >
                Terms &amp; Conditions
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#7D7991]">
        <span>&copy; {new Date().getFullYear()} LOVIA Talk · DESIRE SPACE. All rights reserved.</span>
        <span>Anonymous pen names protect every member&apos;s privacy.</span>
      </div>
    </footer>
  );
};
