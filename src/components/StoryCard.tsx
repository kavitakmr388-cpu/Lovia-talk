import React, { useState } from 'react';
import { Bookmark, BookOpen, Heart } from 'lucide-react';
import type { Story } from '../types';

interface StoryCardProps {
  story: Story;
  isLiked: boolean;
  isSaved: boolean;
  onOpen: (story: Story) => void;
  onToggleLike: (story: Story) => void;
  onToggleSave: (story: Story) => void;
}

export const StoryCard: React.FC<StoryCardProps> = ({
  story,
  isLiked,
  isSaved,
  onOpen,
  onToggleLike,
  onToggleSave,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group rounded-2xl bg-[#110F18] border border-white/[0.08] hover:border-purple-400/30 transition-all duration-200 overflow-hidden flex flex-col justify-between">
      <div>
        {story.imageUrl && !imgFailed ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#181422]">
            <img
              src={story.imageUrl}
              alt={story.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#110F18] via-transparent to-transparent" />
          </div>
        ) : story.imageUrl && imgFailed ? (
          <div className="aspect-[16/10] w-full bg-gradient-to-br from-[#1B132B] via-[#120E1D] to-[#0B0912] flex items-center justify-center border-b border-white/[0.06]">
            <BookOpen className="w-8 h-8 text-purple-300/40" />
          </div>
        ) : null}

        <div className="p-5 sm:p-6 space-y-3">
          {/* Unboxed Zero-Pill Metadata */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-purple-300/90 font-medium">
            <span className="truncate max-w-[240px]">{story.category}</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span className="text-[#A19EB3] font-normal tabular-nums">
              {story.readMinutes} min read
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpen(story)}
            className="text-left w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded-lg"
          >
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-white group-hover:text-purple-200 transition-colors leading-snug">
              {story.title}
            </h3>
          </button>

          <p className="text-sm text-[#B7B3C7] leading-relaxed line-clamp-3">
            {story.excerpt}
          </p>
        </div>
      </div>

      <div className="px-5 sm:px-6 py-3.5 border-t border-white/[0.06] flex items-center justify-between gap-3">
        <div className="text-xs text-[#8F8AA3] truncate">
          <span>{story.isAnonymous ? 'Anonymous' : story.penName}</span>
          <span aria-hidden="true" className="mx-1.5 text-white/25">
            ·
          </span>
          <span>{story.createdAtLabel}</span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onToggleLike(story)}
            aria-label={isLiked ? 'Remove appreciation' : 'Appreciate story'}
            className={`min-h-[44px] min-w-[44px] px-2.5 rounded-xl flex items-center justify-center gap-1.5 text-xs font-medium transition-colors ${
              isLiked
                ? 'text-purple-300 bg-purple-500/15'
                : 'text-[#A19EB3] hover:text-white hover:bg-white/5'
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-purple-400 text-purple-400' : ''}`} />
            <span className="tabular-nums">{story.likesCount}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(story)}
            aria-label={isSaved ? 'Remove bookmark' : 'Bookmark story'}
            className={`min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center transition-colors ${
              isSaved
                ? 'text-purple-300 bg-purple-500/15'
                : 'text-[#A19EB3] hover:text-white hover:bg-white/5'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-purple-400 text-purple-400' : ''}`} />
          </button>
        </div>
      </div>
    </article>
  );
};
