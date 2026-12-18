export type PageId =
  | 'home'
  | 'explore'
  | 'share'
  | 'companion'
  | 'membership'
  | 'auth'
  | 'profile'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms';

export interface Story {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  penName: string;
  isAnonymous: boolean;
  status: 'published' | 'draft';
  readMinutes: number;
  likesCount: number;
  authorId: string;
  createdAtLabel: string;
  imageUrl?: string;
  isSample?: boolean;
}

export interface CategoryInfo {
  id: string;
  name: string;
  description: string;
  group: 'Reflections' | 'Desire & Attraction' | 'Science & Etiquette';
}

export interface UserProfileData {
  uid: string;
  penName: string;
  bio: string;
  favoriteCategory: string;
  membershipTier: 'free';
}

export interface BookmarkItem {
  storyId: string;
  title: string;
  category: string;
  penName: string;
}

export type CompanionTone = 'reflective' | 'candid' | 'romantic' | 'scientific';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
