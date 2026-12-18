import React, { useEffect, useState } from 'react';
import { Bookmark, LogOut, Save, Trash2 } from 'lucide-react';
import { STORY_CATEGORIES } from '../data/categories';
import type { BookmarkItem, PageId, Story, UserProfileData } from '../types';

interface ProfilePageProps {
  isSignedIn: boolean;
  profile: UserProfileData | null;
  myStories: Story[];
  bookmarks: BookmarkItem[];
  onSaveProfile: (updates: {
    penName: string;
    bio: string;
    favoriteCategory: string;
  }) => Promise<void>;
  onDeleteStory: (storyId: string) => Promise<void>;
  onOpenStoryById: (storyId: string) => void;
  onSignOut: () => Promise<void>;
  onNavigate: (page: PageId) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  isSignedIn,
  profile,
  myStories,
  bookmarks,
  onSaveProfile,
  onDeleteStory,
  onOpenStoryById,
  onSignOut,
  onNavigate,
}) => {
  const [penName, setPenName] = useState(profile?.penName ?? '');
  const [bio, setBio] = useState(profile?.bio ?? '');
  const [favoriteCategory, setFavoriteCategory] = useState(
    profile?.favoriteCategory ?? STORY_CATEGORIES[0].name
  );
  const [saving, setSaving] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (profile) {
      setPenName(profile.penName);
      setBio(profile.bio);
      setFavoriteCategory(profile.favoriteCategory);
    }
  }, [profile]);

  if (!isSignedIn || !profile) {
    return (
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-14 pb-24">
        <div className="rounded-3xl bg-[#110F18] border border-white/[0.08] p-8 text-center space-y-5">
          <h1 className="font-display text-3xl font-semibold text-white">
            Your Private Profile
          </h1>
          <p className="text-sm text-[#A19EB3] leading-relaxed">
            Sign in to customize your anonymous pen name, manage published stories, and keep a private reading list.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('auth')}
            className="min-h-[46px] px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-colors"
          >
            Sign In / Join
          </button>
        </div>
      </div>
    );
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSavedFeedback('');
    if (penName.trim().length < 2) {
      setError('Pen name must be at least 2 characters.');
      return;
    }
    setSaving(true);
    try {
      await onSaveProfile({ penName, bio, favoriteCategory });
      setSavedFeedback('Anonymous profile updated.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pb-24 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div className="space-y-1.5">
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white">
            {profile.penName}
          </h1>
          <p className="text-sm text-[#A19EB3]">
            Anonymous Member Profile · Private credentials remain hidden from all visitors
          </p>
        </div>
        <button
          type="button"
          onClick={onSignOut}
          className="self-start sm:self-auto min-h-[44px] px-4 py-2 rounded-xl border border-white/10 hover:border-purple-400/30 text-sm font-medium text-[#C4BFD6] hover:text-white inline-flex items-center gap-2 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Identity & Preferences Form */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-5 rounded-3xl bg-[#110F18] border border-white/[0.08] p-6 space-y-5 self-start"
        >
          <h2 className="font-display text-2xl font-semibold text-white">
            Anonymous Persona
          </h2>

          {error && (
            <div className="rounded-xl bg-red-950/50 border border-red-400/30 px-3.5 py-2.5 text-xs text-red-200">
              {error}
            </div>
          )}
          {savedFeedback && (
            <div className="rounded-xl bg-purple-950/50 border border-purple-400/30 px-3.5 py-2.5 text-xs text-purple-200">
              {savedFeedback}
            </div>
          )}

          <div className="space-y-1.5">
            <label htmlFor="profile-penname" className="block text-xs font-medium text-purple-200">
              Public Pen Name
            </label>
            <input
              id="profile-penname"
              type="text"
              maxLength={40}
              value={penName}
              onChange={(e) => setPenName(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#161322] border border-white/10 focus:border-purple-400/60 focus:outline-none text-sm text-white"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="profile-category" className="block text-xs font-medium text-purple-200">
              Favorite Reading Space
            </label>
            <select
              id="profile-category"
              value={favoriteCategory}
              onChange={(e) => setFavoriteCategory(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#161322] border border-white/10 focus:border-purple-400/60 focus:outline-none text-sm text-white"
            >
              {STORY_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.name} className="bg-[#161322]">
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="profile-bio" className="block text-xs font-medium text-purple-200">
              Private Reflection Note
            </label>
            <textarea
              id="profile-bio"
              rows={3}
              maxLength={300}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full p-3.5 rounded-xl bg-[#161322] border border-white/10 focus:border-purple-400/60 focus:outline-none text-sm text-white"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Preferences'}</span>
          </button>
        </form>

        {/* Published Stories & Saved Bookmarks */}
        <div className="lg:col-span-7 space-y-8">
          <div className="rounded-3xl bg-[#110F18] border border-white/[0.08] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-white">
                Your Published Stories ({myStories.length})
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('share')}
                className="text-xs font-medium text-purple-300 hover:text-purple-200 underline underline-offset-4"
              >
                Write New
              </button>
            </div>

            {myStories.length === 0 ? (
              <p className="text-sm text-[#8F8AA3]">
                You haven&apos;t published any stories yet. Whenever you&apos;re ready, your words stay protected by your pen name.
              </p>
            ) : (
              <div className="divide-y divide-white/[0.06]">
                {myStories.map((story) => (
                  <div
                    key={story.id}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenStoryById(story.id)}
                      className="text-left min-w-0 flex-1"
                    >
                      <div className="text-sm font-medium text-white hover:text-purple-200 truncate">
                        {story.title}
                      </div>
                      <div className="text-xs text-[#8F8AA3] mt-0.5">
                        {story.category} · {story.isAnonymous ? 'Anonymous' : story.penName} ·{' '}
                        {story.likesCount} appreciations
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteStory(story.id)}
                      aria-label={`Delete ${story.title}`}
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#8F8AA3] hover:text-red-300 hover:bg-red-950/30 transition-colors shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-3xl bg-[#110F18] border border-white/[0.08] p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-white">
              Saved Reading List ({bookmarks.length})
            </h2>

            {bookmarks.length === 0 ? (
              <p className="text-sm text-[#8F8AA3]">
                Bookmark stories while exploring to revisit them privately here.
              </p>
            ) : (
              <div className="divide-y divide-white/[0.06]">
                {bookmarks.map((bm) => (
                  <button
                    key={bm.storyId}
                    type="button"
                    onClick={() => onOpenStoryById(bm.storyId)}
                    className="w-full py-3.5 flex items-center justify-between gap-3 text-left hover:bg-white/[0.02] rounded-xl px-2 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-white truncate">{bm.title}</div>
                      <div className="text-xs text-[#8F8AA3] mt-0.5">
                        {bm.category} · {bm.penName}
                      </div>
                    </div>
                    <Bookmark className="w-4 h-4 text-purple-400 fill-purple-400 shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
