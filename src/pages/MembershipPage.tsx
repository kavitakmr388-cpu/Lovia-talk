import React, { useState } from 'react';
import { Check, Copy, ExternalLink, QrCode, ShieldCheck } from 'lucide-react';
import type { PageId } from '../types';

interface MembershipPageProps {
  isSignedIn: boolean;
  onNavigate: (page: PageId) => void;
}

const UPI_ID = 'donationbox8955@axl';
const UPI_DEEP_LINK = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=NITESH&cu=INR`;

export const MembershipPage: React.FC<MembershipPageProps> = ({
  isSignedIn,
  onNavigate,
}) => {
  const [waitlistJoined, setWaitlistJoined] = useState(false);
  const [copied, setCopied] = useState(false);
  const [qrFailed, setQrFailed] = useState(false);

  const handleCopyUpi = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(UPI_ID);
      } else {
        throw new Error('Clipboard API unavailable');
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      try {
        const el = document.createElement('textarea');
        el.value = UPI_ID;
        el.setAttribute('readonly', '');
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2400);
      } catch {
        setCopied(false);
      }
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pb-24 space-y-10">
      <div className="space-y-3 border-b border-white/[0.08] pb-6">
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white">
          Premium Membership &amp; Patron Support
        </h1>
        <p className="text-sm sm:text-base text-[#A19EB3] max-w-2xl">
          LOVIA Talk is free to explore and express yourself. Automated card billing is not enabled—you can support the sanctuary directly via UPI below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* Free Sanctuary Tier */}
        <div className="rounded-3xl bg-[#110F18] border border-white/[0.08] p-7 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Sanctuary Free
              </h2>
              <span className="text-xs font-medium text-purple-300">Active Now</span>
            </div>
            <div className="font-display text-4xl font-semibold text-white tabular-nums">
              $0 <span className="text-sm font-sans font-normal text-[#8F8AA3]">/ forever</span>
            </div>
            <p className="text-sm text-[#A19EB3] leading-relaxed">
              Full access to reading, anonymous publishing, and private reflections inside DESIRE SPACE.
            </p>
            <ul className="space-y-3 pt-2 text-sm text-[#D5D0E6]">
              {[
                'Unlimited reading across all 14 story categories',
                'Anonymous publishing under a custom pen name',
                'Private reading bookmarks and story appreciation',
                'Conversations with Aria, our clearly identified AI Companion',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onNavigate(isSignedIn ? 'profile' : 'auth')}
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#1A1626] hover:bg-[#231D33] border border-white/10 text-white text-sm font-medium transition-colors"
          >
            {isSignedIn ? 'View Your Active Profile' : 'Create Free Account'}
          </button>
        </div>

        {/* Velvet Patron Preview */}
        <div className="rounded-3xl bg-[#151122] border border-purple-400/35 p-7 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Velvet Patron
              </h2>
              <span className="text-xs font-medium text-purple-200">Supporter Circle</span>
            </div>
            <div className="font-display text-4xl font-semibold text-white">
              Voluntary UPI
            </div>
            <p className="text-sm text-[#B7B3C7] leading-relaxed">
              Helps fund server hosting, AI companion availability, and keeps DESIRE SPACE completely free from intrusive ads.
            </p>
            <ul className="space-y-3 pt-2 text-sm text-[#E5E0F7]">
              {[
                'Supports anonymous community hosting & moderation',
                'Funds private, stateless Aria AI Companion sessions',
                'Early access to upcoming multi-chapter draft vaults',
                'Zero third-party advertising, ever',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-purple-300 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {waitlistJoined ? (
            <div className="min-h-[48px] px-5 py-3 rounded-xl bg-purple-600/20 border border-purple-400/40 text-purple-100 text-sm font-medium flex items-center justify-center text-center">
              Interest noted — scan the UPI QR below anytime to contribute directly.
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setWaitlistJoined(true)}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-colors"
            >
              Join Patron Updates List
            </button>
          )}
        </div>
      </div>

      {/* Direct UPI Contribution Section */}
      <section className="rounded-3xl bg-[#110F18] border border-purple-400/25 p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Support LOVIA Talk via PhonePe / UPI
              </h2>
              <p className="text-sm sm:text-base text-[#A19EB3] leading-relaxed">
                Scan the QR code with PhonePe or any UPI app, or copy the UPI ID below to send a voluntary contribution of your choice.
              </p>
            </div>

            <div className="rounded-2xl bg-[#171422] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5 min-w-0">
                <div className="text-xs text-[#8F8AA3]">Official UPI ID</div>
                <div className="font-mono text-base sm:text-lg text-purple-200 truncate">
                  {UPI_ID}
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyUpi}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors shrink-0 whitespace-nowrap"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied UPI ID' : 'Copy UPI ID'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={UPI_DEEP_LINK}
                rel="noopener noreferrer"
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#1A1626] hover:bg-[#231D33] border border-purple-400/30 text-purple-100 text-sm font-medium inline-flex items-center gap-2 transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-purple-300" />
                <span>Open in UPI App</span>
              </a>
              <span className="text-xs text-[#8F8AA3]">
                Payee Name: NITESH · PhonePe / GPay / Paytm / BHIM
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[270px] rounded-2xl overflow-hidden border border-purple-400/30 bg-[#0A090F] p-2">
              {!qrFailed ? (
                <img
                  src="/assets/aistudio/IMG_6051_d808e672.jpeg"
                  alt="PhonePe UPI QR code for donationbox8955@axl (NITESH)"
                  referrerPolicy="no-referrer"
                  onError={() => setQrFailed(true)}
                  className="w-full h-auto rounded-xl object-contain"
                />
              ) : (
                <div className="aspect-[3/4] rounded-xl bg-[#151220] flex flex-col items-center justify-center gap-2 p-6 text-center">
                  <QrCode className="w-10 h-10 text-purple-300" />
                  <span className="text-xs text-[#A19EB3]">{UPI_ID}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="rounded-2xl bg-[#110F18] border border-white/[0.08] p-5 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-[#A19EB3] leading-relaxed">
          Transparency note: Contributions are processed directly by your own UPI app to <span className="text-purple-200">{UPI_ID}</span>. LOVIA Talk never collects or stores card numbers, bank credentials, or payment details.
        </p>
      </div>
    </div>
  );
};

