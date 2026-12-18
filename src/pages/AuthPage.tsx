import React, { useState } from 'react';
import { Lock, ShieldCheck, UserCheck } from 'lucide-react';
import type { PageId } from '../types';

interface AuthPageProps {
  isSignedIn: boolean;
  penName?: string;
  onGoogleAuth: (preferredPenName?: string) => Promise<void>;
  onNavigate: (page: PageId) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({
  isSignedIn,
  penName,
  onGoogleAuth,
  onNavigate,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>('signup');
  const [customPenName, setCustomPenName] = useState('');
  const [ageConfirmed, setAgeConfirmed] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAuth = async () => {
    setError('');
    if (mode === 'signup' && !ageConfirmed) {
      setError('You must confirm you are 18 years or older to join LOVIA Talk.');
      return;
    }
    setLoading(true);
    try {
      await onGoogleAuth(mode === 'signup' ? customPenName : undefined);
      onNavigate('profile');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Sign-in could not be completed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (isSignedIn) {
    return (
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-14 pb-24">
        <div className="rounded-3xl bg-[#110F18] border border-purple-400/25 p-8 text-center space-y-5">
          <UserCheck className="w-11 h-11 text-purple-400 mx-auto" />
          <h1 className="font-display text-3xl font-semibold text-white">
            Signed in as {penName || 'Member'}
          </h1>
          <p className="text-sm text-[#A19EB3]">
            Your private account is active. Only your chosen anonymous pen name is ever shown on published stories.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="min-h-[46px] px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-colors"
            >
              Go to Profile
            </button>
            <button
              type="button"
              onClick={() => onNavigate('share')}
              className="min-h-[46px] px-5 py-2.5 rounded-xl border border-white/15 text-white text-sm font-medium hover:bg-white/5 transition-colors"
            >
              Share a Story
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-10 sm:py-16 pb-24 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white">
          {mode === 'signup' ? 'Join DESIRE SPACE' : 'Welcome Back'}
        </h1>
        <p className="text-sm text-[#A19EB3]">
          Private, anonymous-by-default access for consenting adults (18+).
        </p>
      </div>

      <div className="rounded-3xl bg-[#110F18] border border-white/[0.08] p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#0B0911] border border-white/[0.06]">
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setError('');
            }}
            className={`min-h-[42px] rounded-lg text-sm font-medium transition-colors ${
              mode === 'signup' ? 'bg-purple-600 text-white' : 'text-[#A19EB3] hover:text-white'
            }`}
          >
            Create Account
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`min-h-[42px] rounded-lg text-sm font-medium transition-colors ${
              mode === 'login' ? 'bg-purple-600 text-white' : 'text-[#A19EB3] hover:text-white'
            }`}
          >
            Sign In
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl bg-red-950/50 border border-red-400/30 px-4 py-3 text-sm text-red-200"
          >
            {error}
          </div>
        )}

        {mode === 'signup' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="auth-penname" className="block text-sm font-medium text-purple-100">
                Choose an Anonymous Pen Name (Optional)
              </label>
              <input
                id="auth-penname"
                type="text"
                maxLength={40}
                value={customPenName}
                onChange={(e) => setCustomPenName(e.target.value)}
                placeholder="e.g., Velvet Dusk (never your real name)"
                className="w-full min-h-[46px] px-4 rounded-xl bg-[#161322] border border-white/10 focus:border-purple-400/60 focus:outline-none text-sm text-white placeholder:text-[#7D7991]"
              />
            </div>

            <label className="flex items-start gap-3 p-3.5 rounded-xl bg-[#161322] border border-white/[0.06] cursor-pointer">
              <input
                type="checkbox"
                checked={ageConfirmed}
                onChange={(e) => setAgeConfirmed(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-purple-500 rounded shrink-0"
              />
              <span className="text-xs text-[#C4BFD6] leading-relaxed">
                I confirm that I am at least 18 years old and agree to the{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="text-purple-300 underline underline-offset-2"
                >
                  Terms &amp; Conditions
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="text-purple-300 underline underline-offset-2"
                >
                  Privacy Policy
                </button>
                .
              </span>
            </label>
          </div>
        )}

        <button
          type="button"
          disabled={loading}
          onClick={handleAuth}
          className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2.5 transition-colors"
        >
          <Lock className="w-4 h-4" />
          <span>
            {loading
              ? 'Connecting securely...'
              : mode === 'signup'
              ? 'Continue with Google'
              : 'Sign In with Google'}
          </span>
        </button>

        <div className="pt-2 border-t border-white/[0.06] flex items-start gap-2.5 text-xs text-[#8F8AA3]">
          <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
          <span>
            Privacy guarantee: Your Google email is stored strictly for private authentication and never appears on public stories or member profiles.
          </span>
        </div>
      </div>
    </div>
  );
};
