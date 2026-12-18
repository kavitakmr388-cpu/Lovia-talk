import React, { useEffect } from 'react';
import { Bookmark, Heart, MessageCircleHeart, X } from 'lucide-react';
import type { Story } from '../types';

interface StoryReaderModalProps {
  story: Story | null;
  isLiked: boolean;
  isSaved: boolean;
  onClose: () => void;
  onToggleLike: (story: Story) => void;
  onToggleSave: (story: Story) => void;
  onDiscussWithAI: (story: Story) => void;
}

export const StoryReaderModal: React.FC<StoryReaderModalProps> = ({
  story,
  isLiked,
  isSaved,
  onClose,
  onToggleLike,
  onToggleSave,
  onDiscussWithAI,
}) => {
  useEffect(() => {
    if (!story) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [story, onClose]);

  if (!story) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={story.title}
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#110F18] border border-purple-400/20 p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-purple-300 font-medium">
              <span>{story.category}</span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span className="text-[#A19EB3] font-normal tabular-nums">
                {story.readMinutes} min read
              </span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span className="text-[#A19EB3] font-normal">
                {story.isAnonymous ? 'Anonymous' : story.penName}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white leading-tight">
              {story.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close story"
            className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-[#A19EB3] hover:text-white hover:bg-white/5 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-base text-[#DED9ED] leading-relaxed whitespace-pre-line">
          {story.content}
        </div>

        <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleLike(story)}
              className={`min-h-[44px] px-4 rounded-xl border text-sm font-medium inline-flex items-center gap-2 transition-colors ${
                isLiked
                  ? 'bg-purple-600/20 border-purple-400/40 text-purple-200'
                  : 'bg-[#171422] border-white/10 text-[#C4BFD6] hover:text-white'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-purple-400 text-purple-400' : ''}`} />
              <span className="tabular-nums">{story.likesCount}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(story)}
              className={`min-h-[44px] px-4 rounded-xl border text-sm font-medium inline-flex items-center gap-2 transition-colors ${
                isSaved
                  ? 'bg-purple-600/20 border-purple-400/40 text-purple-200'
                  : 'bg-[#171422] border-white/10 text-[#C4BFD6] hover:text-white'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-purple-400 text-purple-400' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onDiscussWithAI(story)}
            className="min-h-[44px] px-5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium inline-flex items-center gap-2 transition-colors"
          >
            <MessageCircleHeart className="w-4 h-4" />
            <span>Reflect with AI Companion</span>
          </button>
        </div>
      </div>
    </div>
  );
};
