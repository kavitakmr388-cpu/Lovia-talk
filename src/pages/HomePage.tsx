import React, { useState } from 'react';
import { ArrowRight, Feather, MessageCircleHeart, ShieldCheck } from 'lucide-react';
import { DesireSpaceLockup } from '../components/BrandMark';
import { StoryCard } from '../components/StoryCard';
import { STORY_CATEGORIES } from '../data/categories';
import type { PageId, Story } from '../types';

interface HomePageProps {
  stories: Story[];
  likedIds: Set<string>;
  savedIds: Set<string>;
  onNavigate: (page: PageId) => void;
  onSelectCategory: (categoryName: string) => void;
  onOpenStory: (story: Story) => void;
  onToggleLike: (story: Story) => void;
  onToggleSave: (story: Story) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  stories,
  likedIds,
  savedIds,
  onNavigate,
  onSelectCategory,
  onOpenStory,
  onToggleLike,
  onToggleSave,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const trendingStories = [...stories]
    .sort((a, b) => b.likesCount - a.likesCount)
    .slice(0, 3);

  const popularCategories = STORY_CATEGORIES.slice(0, 8);

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div>
                <DesireSpaceLockup />
              </div>

              <h1
                className="font-display font-semibold text-white tracking-tight leading-[1.06] text-balance"
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 4rem)' }}
              >
                Your Thoughts. Your Desires. Your Stories.
              </h1>

              <p className="text-base sm:text-lg text-[#C4BFD6] leading-relaxed max-w-xl">
                A private space to express yourself, discover stories and feel heard.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('explore')}
                  className="min-h-[48px] px-7 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 active:scale-[0.99] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all whitespace-nowrap shrink-0"
                >
                  <span>Explore Stories</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('companion')}
                  className="min-h-[48px] px-6 py-3 rounded-xl bg-[#14111D] hover:bg-[#1C1729] border border-purple-400/30 text-purple-100 text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircleHeart className="w-4 h-4 text-purple-300" />
                  <span>Start AI Chat</span>
                </button>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#8F8AA3]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-purple-400/80" />
                  18+ Adults Only · Non-Explicit
                </span>
                <span aria-hidden="true">·</span>
                <span>Anonymous Pen Names</span>
                <span aria-hidden="true">·</span>
                <span>Private AI Reflections</span>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-white/[0.08] bg-[#110F18] aspect-[16/10] lg:aspect-auto lg:h-full min-h-[260px]">
                {!heroImgFailed ? (
                  <img
                    src="/src/assets/images/hero_desire_space_1797583238979.jpg"
                    alt="DESIRE SPACE twilight sanctuary lounge overlooking city lights"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#1D1230] via-[#110E1B] to-[#08070B]" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#08070B]/90 via-[#08070B]/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7 flex items-end justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs text-purple-300 font-medium">
                      Evening Editorial Sanctuary
                    </div>
                    <p className="font-display text-xl sm:text-2xl text-white font-medium leading-snug max-w-md">
                      Speak freely behind an anonymous pen name, without judgment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Stories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              Trending Stories
            </h2>
            <p className="text-sm sm:text-base text-[#A19EB3] max-w-xl">
              Honest reflections, unspoken attraction, and emotional truths shared by adults this week.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="self-start sm:self-auto min-h-[44px] px-4 py-2 rounded-xl border border-white/10 hover:border-purple-400/35 text-sm font-medium text-purple-200 hover:text-white inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <span>View all stories</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingStories.map((story) => (
            <StoryCard
              key={story.id}
              story={story}
              isLiked={likedIds.has(story.id)}
              isSaved={savedIds.has(story.id)}
              onOpen={onOpenStory}
              onToggleLike={onToggleLike}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      </section>

      {/* Popular Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              Popular Categories
            </h2>
            <p className="text-sm sm:text-base text-[#A19EB3] max-w-xl">
              Explore fourteen curated spaces spanning relationships, unspoken attraction, and the science of desire.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('All');
              onNavigate('explore');
            }}
            className="self-start sm:self-auto min-h-[44px] px-4 py-2 rounded-xl border border-white/10 hover:border-purple-400/35 text-sm font-medium text-purple-200 hover:text-white inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <span>All 14 categories</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {popularCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                onSelectCategory(cat.name);
                onNavigate('explore');
              }}
              className="group text-left p-5 rounded-2xl bg-[#110F18] hover:bg-[#161322] border border-white/[0.08] hover:border-purple-400/35 transition-all flex flex-col justify-between gap-4 min-h-[144px]"
            >
              <div className="space-y-2">
                <div className="text-xs text-purple-300/80 font-medium">{cat.group}</div>
                <h3 className="font-display text-xl font-semibold text-white group-hover:text-purple-200 transition-colors leading-snug">
                  {cat.name}
                </h3>
                <p className="text-xs text-[#A19EB3] leading-relaxed line-clamp-2">
                  {cat.description}
                </p>
              </div>
              <div className="text-xs font-medium text-purple-300 inline-flex items-center gap-1.5">
                <span>Read space</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Editorial Closing Invitation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#110F18] border border-purple-400/20 p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Have an unspoken thought you need to put into words?
            </h2>
            <p className="text-sm sm:text-base text-[#A19EB3] leading-relaxed">
              Publish anonymously under a pen name or talk it through privately with Aria, our clearly identified AI companion.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('share')}
              className="min-h-[48px] px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <Feather className="w-4 h-4" />
              <span>Share Your Story</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
