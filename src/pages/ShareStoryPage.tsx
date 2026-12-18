import React, { useEffect, useState } from 'react';
import { CheckCircle2, Lock, Send } from 'lucide-react';
import { STORY_CATEGORIES } from '../data/categories';
import type { PageId } from '../types';

interface ShareStoryPageProps {
  isSignedIn: boolean;
  defaultPenName: string;
  onSignIn: () => Promise<void>;
  onPublishStory: (input: {
    title: string;
    excerpt: string;
    content: string;
    category: string;
    penName: string;
    isAnonymous: boolean;
  }) => Promise<void>;
  onNavigate: (page: PageId) => void;
}

export const ShareStoryPage: React.FC<ShareStoryPageProps> = ({
  isSignedIn,
  defaultPenName,
  onSignIn,
  onPublishStory,
  onNavigate,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(STORY_CATEGORIES[0].name);
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [penName, setPenName] = useState(defaultPenName || 'Velvet Writer');
  const [penNameEdited, setPenNameEdited] = useState(false);

  useEffect(() => {
    if (defaultPenName && !penNameEdited) {
      setPenName(defaultPenName);
    }
  }, [defaultPenName, penNameEdited]);
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [confirmedGuidelines, setConfirmedGuidelines] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [publishedSuccess, setPublishedSuccess] = useState(false);

  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  const estMinutes = Math.max(1, Math.round(wordCount / 180) || 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (title.trim().length < 3) {
      setError('Please enter a title of at least 3 characters.');
      return;
    }
    if (content.trim().length < 40) {
      setError('Please share at least 40 characters so readers can connect with your story.');
      return;
    }
    if (!confirmedGuidelines) {
      setError('Please confirm that your story is 18+ consenting, respectful, and non-explicit.');
      return;
    }
    if (!isSignedIn) {
      setError('Please sign in with Google first to publish safely under your anonymous pen name.');
      return;
    }

    setSubmitting(true);
    try {
      await onPublishStory({
        title,
        excerpt,
        content,
        category,
        penName,
        isAnonymous,
      });
      setPublishedSuccess(true);
      setTitle('');
      setExcerpt('');
      setContent('');
      setConfirmedGuidelines(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to publish story right now.');
    } finally {
      setSubmitting(false);
    }
  };

  if (publishedSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14 sm:py-20 pb-24">
        <div className="rounded-3xl bg-[#110F18] border border-purple-400/25 p-8 sm:p-10 text-center space-y-5">
          <CheckCircle2 className="w-12 h-12 text-purple-400 mx-auto" />
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white">
            Your story is live in DESIRE SPACE
          </h1>
          <p className="text-sm sm:text-base text-[#A19EB3] leading-relaxed">
            Thank you for trusting LOVIA Talk with your voice. Your real email and identity remain strictly private.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setPublishedSuccess(false);
                onNavigate('explore');
              }}
              className="min-h-[46px] px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-colors"
            >
              Read in Explore Stories
            </button>
            <button
              type="button"
              onClick={() => setPublishedSuccess(false)}
              className="min-h-[46px] px-5 py-2.5 rounded-xl border border-white/15 text-white text-sm font-medium hover:bg-white/5 transition-colors"
            >
              Write Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 pb-24 space-y-8">
      <div className="space-y-2 border-b border-white/[0.08] pb-6">
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white">
          Share Your Story
        </h1>
        <p className="text-sm sm:text-base text-[#A19EB3]">
          Express personal thoughts, relationship experiences, or non-explicit wishes behind complete anonymity.
        </p>
      </div>

      {!isSignedIn && (
        <div className="rounded-2xl bg-[#161224] border border-purple-400/25 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-purple-300 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="text-sm font-semibold text-white">
                Private Sign-In Required to Publish
              </div>
              <p className="text-xs text-[#B7B3C7]">
                You can draft freely below. Signing in with Google links your anonymous pen name without ever showing your email publicly.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onSignIn}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium whitespace-nowrap shrink-0 transition-colors"
          >
            Sign In with Google
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div
            role="alert"
            className="rounded-xl bg-red-950/50 border border-red-400/30 px-4 py-3 text-sm text-red-200"
          >
            {error}
          </div>
        )}

        <div className="space-y-2">
          <label htmlFor="story-title" className="block text-sm font-medium text-purple-100">
            Story Headline
          </label>
          <input
            id="story-title"
            type="text"
            maxLength={140}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Give your thought a memorable title..."
            className="w-full min-h-[48px] px-4 rounded-xl bg-[#110F18] border border-white/10 focus:border-purple-400/60 focus:outline-none text-sm sm:text-base text-white placeholder:text-[#7D7991]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="story-category" className="block text-sm font-medium text-purple-100">
              Category
            </label>
            <select
              id="story-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full min-h-[48px] px-4 rounded-xl bg-[#110F18] border border-white/10 focus:border-purple-400/60 focus:outline-none text-sm text-white"
            >
              {STORY_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.name} className="bg-[#110F18]">
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-medium text-purple-100">Author Display</span>
            <div className="flex items-center gap-2 min-h-[48px]">
              <button
                type="button"
                onClick={() => setIsAnonymous(true)}
                className={`flex-1 min-h-[44px] px-3 rounded-xl text-xs font-medium border transition-colors ${
                  isAnonymous
                    ? 'bg-purple-600/25 border-purple-400/50 text-purple-100'
                    : 'bg-[#110F18] border-white/10 text-[#A19EB3]'
                }`}
              >
                Anonymous
              </button>
              <button
                type="button"
                onClick={() => setIsAnonymous(false)}
                className={`flex-1 min-h-[44px] px-3 rounded-xl text-xs font-medium border transition-colors ${
                  !isAnonymous
                    ? 'bg-purple-600/25 border-purple-400/50 text-purple-100'
                    : 'bg-[#110F18] border-white/10 text-[#A19EB3]'
                }`}
              >
                Pen Name
              </button>
            </div>
          </div>
        </div>

        {!isAnonymous && (
          <div className="space-y-2">
            <label htmlFor="story-penname" className="block text-sm font-medium text-purple-100">
              Public Pen Name (Never your real name)
            </label>
            <input
              id="story-penname"
              type="text"
              maxLength={40}
              value={penName}
              onChange={(e) => {
                setPenNameEdited(true);
                setPenName(e.target.value);
              }}
              placeholder="e.g., Midnight Velour"
              className="w-full min-h-[48px] px-4 rounded-xl bg-[#110F18] border border-white/10 focus:border-purple-400/60 focus:outline-none text-sm text-white placeholder:text-[#7D7991]"
            />
          </div>
        )}

        <div className="space-y-2">
          <label htmlFor="story-excerpt" className="block text-sm font-medium text-purple-100">
            Short Preview (Optional)
          </label>
          <input
            id="story-excerpt"
            type="text"
            maxLength={280}
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="One or two sentences shown on the story card..."
            className="w-full min-h-[48px] px-4 rounded-xl bg-[#110F18] border border-white/10 focus:border-purple-400/60 focus:outline-none text-sm text-white placeholder:text-[#7D7991]"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="story-content" className="block text-sm font-medium text-purple-100">
              Your Story
            </label>
            <span className="text-xs text-[#8F8AA3] tabular-nums">
              {content.length}/6000 chars · ~{estMinutes} min read
            </span>
          </div>
          <textarea
            id="story-content"
            rows={8}
            maxLength={6000}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write honestly and reflectively. Remember: keep all themes strictly 18+, consensual, and non-explicit..."
            className="w-full p-4 rounded-2xl bg-[#110F18] border border-white/10 focus:border-purple-400/60 focus:outline-none text-sm sm:text-base text-white placeholder:text-[#7D7991] leading-relaxed"
          />
        </div>

        <label className="flex items-start gap-3 p-4 rounded-xl bg-[#110F18] border border-white/[0.08] cursor-pointer">
          <input
            type="checkbox"
            checked={confirmedGuidelines}
            onChange={(e) => setConfirmedGuidelines(e.target.checked)}
            className="mt-1 w-4 h-4 accent-purple-500 rounded shrink-0"
          />
          <span className="text-xs sm:text-sm text-[#B7B3C7] leading-relaxed">
            I confirm I am 18+ and this story respects LOVIA Talk guidelines: consenting adults only, no sexually explicit content, and no personally identifying details of real people.
          </span>
        </label>

        <div className="flex items-center justify-end gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>{submitting ? 'Publishing...' : 'Publish Story Anonymously'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
