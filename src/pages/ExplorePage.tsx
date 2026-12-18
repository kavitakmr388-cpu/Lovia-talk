import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { StoryCard } from '../components/StoryCard';
import { STORY_CATEGORIES } from '../data/categories';
import type { PageId, Story } from '../types';

interface ExplorePageProps {
  stories: Story[];
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  likedIds: Set<string>;
  savedIds: Set<string>;
  onOpenStory: (story: Story) => void;
  onToggleLike: (story: Story) => void;
  onToggleSave: (story: Story) => void;
  onNavigate: (page: PageId) => void;
}

type SortOption = 'trending' | 'recent' | 'short';

export const ExplorePage: React.FC<ExplorePageProps> = ({
  stories,
  selectedCategory,
  onSelectCategory,
  likedIds,
  savedIds,
  onOpenStory,
  onToggleLike,
  onToggleSave,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('trending');
  const [showAllCats, setShowAllCats] = useState(false);

  const filteredStories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = stories.filter((story) => {
      const catMatch = selectedCategory === 'All' || story.category === selectedCategory;
      const queryMatch =
        !q ||
        story.title.toLowerCase().includes(q) ||
        story.excerpt.toLowerCase().includes(q) ||
        story.category.toLowerCase().includes(q) ||
        story.penName.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });

    if (sortBy === 'trending') {
      return [...list].sort((a, b) => b.likesCount - a.likesCount);
    }
    if (sortBy === 'short') {
      return [...list].sort((a, b) => a.readMinutes - b.readMinutes);
    }
    return list;
  }, [stories, selectedCategory, searchQuery, sortBy]);

  const visibleCategories = showAllCats ? STORY_CATEGORIES : STORY_CATEGORIES.slice(0, 7);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pb-20 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white">
            Explore Stories
          </h1>
          <p className="text-sm sm:text-base text-[#A19EB3] max-w-2xl">
            Browse candid 18+ non-explicit reflections, relationship experiences, and psychology essays across 14 spaces.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('share')}
          className="self-start md:self-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
        >
          Write a Story
        </button>
      </div>

      {/* Search & Sort Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#8F8AA3] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search stories, themes, or pen names..."
            aria-label="Search stories"
            className="w-full min-h-[46px] pl-11 pr-10 rounded-xl bg-[#110F18] border border-white/10 focus:border-purple-400/60 focus:outline-none text-sm text-white placeholder:text-[#7D7991]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] flex items-center justify-center text-[#A19EB3] hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#110F18] border border-white/10 shrink-0">
          <SlidersHorizontal className="w-4 h-4 text-[#8F8AA3] ml-2.5 mr-1 hidden sm:block" />
          {(
            [
              { id: 'trending', label: 'Trending' },
              { id: 'recent', label: 'Recent' },
              { id: 'short', label: 'Quick Reads' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSortBy(opt.id)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                sortBy === opt.id
                  ? 'bg-purple-600 text-white'
                  : 'text-[#A19EB3] hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
              selectedCategory === 'All'
                ? 'bg-purple-600 border-purple-500 text-white'
                : 'bg-[#110F18] border-white/[0.08] text-[#C4BFD6] hover:border-purple-400/35 hover:text-white'
            }`}
          >
            All Categories
          </button>

          {visibleCategories.map((cat) => {
            const active = selectedCategory === cat.name;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.name)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
                  active
                    ? 'bg-purple-600 border-purple-500 text-white'
                    : 'bg-[#110F18] border-white/[0.08] text-[#C4BFD6] hover:border-purple-400/35 hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setShowAllCats((prev) => !prev)}
            className="min-h-[40px] px-3 py-1.5 text-xs font-medium text-purple-300 hover:text-purple-200 underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            {showAllCats ? 'Show fewer' : `Show all ${STORY_CATEGORIES.length} categories`}
          </button>
        </div>
      </div>

      {/* Results Grid */}
      {filteredStories.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStories.map((story) => (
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
      ) : (
        <div className="rounded-2xl bg-[#110F18] border border-white/[0.08] p-10 text-center space-y-4">
          <h2 className="font-display text-2xl font-semibold text-white">
            No stories in this view yet
          </h2>
          <p className="text-sm text-[#A19EB3] max-w-md mx-auto">
            Be the first adult voice to share a thoughtful reflection in{' '}
            <span className="text-purple-200">{selectedCategory}</span>, or reset your filter.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All');
                setSearchQuery('');
              }}
              className="min-h-[44px] px-5 py-2 rounded-xl border border-white/15 text-sm font-medium text-white hover:bg-white/5 transition-colors"
            >
              Reset Filters
            </button>
            <button
              type="button"
              onClick={() => onNavigate('share')}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-sm font-medium text-white transition-colors"
            >
              Share First Story
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
