import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { StoryReaderModal } from './components/StoryReaderModal';
import { SAMPLE_STORIES } from './data/sampleStories';
import {
  auth,
  createStoryInFirestore,
  deleteStoryInFirestore,
  ensureUserProfile,
  fetchPublishedStories,
  fetchUserBookmarks,
  fetchUserLikes,
  fetchUserStories,
  signInWithGoogle,
  signOutUser,
  testConnection,
  toggleBookmarkInFirestore,
  toggleStoryLikeInFirestore,
  updateUserProfileInFirestore,
} from './lib/firebase';
import { AuthPage } from './pages/AuthPage';
import { CompanionPage } from './pages/CompanionPage';
import { ExplorePage } from './pages/ExplorePage';
import { HomePage } from './pages/HomePage';
import { AboutPage, ContactPage, PrivacyPage, TermsPage } from './pages/InfoPages';
import { MembershipPage } from './pages/MembershipPage';
import { ProfilePage } from './pages/ProfilePage';
import { ShareStoryPage } from './pages/ShareStoryPage';
import type { BookmarkItem, PageId, Story, UserProfileData } from './types';

function AppShell() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [aiInitialPrompt, setAiInitialPrompt] = useState<string>('');
  const [toast, setToast] = useState<string>('');

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileData | null>(null);

  const [sampleStories, setSampleStories] = useState<Story[]>(SAMPLE_STORIES);
  const [communityStories, setCommunityStories] = useState<Story[]>([]);
  const [myStories, setMyStories] = useState<Story[]>([]);
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? '' : prev));
    }, 3200);
  }, []);

  useEffect(() => {
    testConnection();
    fetchPublishedStories().then(setCommunityStories);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);

      if (!firebaseUser) {
        setProfile(null);
        setMyStories([]);
        setBookmarks([]);
        setLikedIds(new Set());
        return;
      }

      try {
        const [prof, authored, saved, likes] = await Promise.all([
          ensureUserProfile(firebaseUser),
          fetchUserStories(firebaseUser.uid),
          fetchUserBookmarks(firebaseUser.uid),
          fetchUserLikes(firebaseUser.uid),
        ]);
        setProfile(prof);
        setMyStories(authored);
        setBookmarks(saved);
        setLikedIds(new Set(likes));
      } catch (err) {
        console.error('Error hydrating authenticated session:', err);
      }
    });
    return unsubscribe;
  }, []);

  const allStories = useMemo(() => {
    const seen = new Set<string>();
    const combined: Story[] = [];
    for (const s of [...communityStories, ...sampleStories]) {
      if (!seen.has(s.id)) {
        seen.add(s.id);
        combined.push(s);
      }
    }
    return combined;
  }, [communityStories, sampleStories]);

  const savedIds = useMemo(
    () => new Set(bookmarks.map((b) => b.storyId)),
    [bookmarks]
  );

  const navigate = useCallback((page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoogleSignIn = async (preferredPenName?: string) => {
    const signedUser = await signInWithGoogle();
    const prof = await ensureUserProfile(signedUser, preferredPenName);
    setProfile(prof);
    showToast(`Signed in privately as ${prof.penName}`);
  };

  const handleSignOut = async () => {
    await signOutUser();
    showToast('Signed out securely');
    navigate('home');
  };

  const handlePublishStory = async (input: {
    title: string;
    excerpt: string;
    content: string;
    category: string;
    penName: string;
    isAnonymous: boolean;
  }) => {
    if (!user) {
      throw new Error('Please sign in first.');
    }
    const created = await createStoryInFirestore({
      uid: user.uid,
      ...input,
    });
    setCommunityStories((prev) => [created, ...prev]);
    setMyStories((prev) => [created, ...prev]);
    showToast('Story published anonymously to DESIRE SPACE');
  };

  const handleDeleteStory = async (storyId: string) => {
    try {
      await deleteStoryInFirestore(storyId);
      setMyStories((prev) => prev.filter((s) => s.id !== storyId));
      setCommunityStories((prev) => prev.filter((s) => s.id !== storyId));
      if (activeStory?.id === storyId) {
        setActiveStory(null);
      }
      showToast('Story removed');
    } catch (err) {
      console.error(err);
      showToast('Could not remove story right now');
    }
  };

  const handleToggleLike = async (story: Story) => {
    const currentlyLiked = likedIds.has(story.id);
    const nextLiked = new Set(likedIds);
    if (currentlyLiked) {
      nextLiked.delete(story.id);
    } else {
      nextLiked.add(story.id);
    }
    setLikedIds(nextLiked);

    const delta = currentlyLiked ? -1 : 1;
    const updateCount = (list: Story[]) =>
      list.map((item) =>
        item.id === story.id
          ? { ...item, likesCount: Math.max(0, item.likesCount + delta) }
          : item
      );

    if (story.isSample) {
      setSampleStories(updateCount);
    } else {
      setCommunityStories(updateCount);
    }

    if (activeStory?.id === story.id) {
      setActiveStory({
        ...activeStory,
        likesCount: Math.max(0, activeStory.likesCount + delta),
      });
    }

    if (user && !story.isSample) {
      try {
        await toggleStoryLikeInFirestore(user.uid, story, currentlyLiked);
      } catch (err) {
        console.error(err);
        showToast('Could not sync appreciation right now');
      }
    }
  };

  const handleToggleSave = async (story: Story) => {
    if (!user) {
      showToast('Sign in to save bookmarks privately to your profile');
      navigate('auth');
      return;
    }

    const currentlySaved = savedIds.has(story.id);
    try {
      await toggleBookmarkInFirestore(user.uid, story, currentlySaved);
      if (currentlySaved) {
        setBookmarks((prev) => prev.filter((b) => b.storyId !== story.id));
        showToast('Removed from reading list');
      } else {
        setBookmarks((prev) => [
          {
            storyId: story.id,
            title: story.title,
            category: story.category,
            penName: story.isAnonymous ? 'Anonymous' : story.penName,
          },
          ...prev,
        ]);
        showToast('Saved to your private reading list');
      }
    } catch (err) {
      console.error(err);
      showToast('Could not update bookmark right now');
    }
  };

  const handleSaveProfile = async (updates: {
    penName: string;
    bio: string;
    favoriteCategory: string;
  }) => {
    if (!user) return;
    await updateUserProfileInFirestore(user.uid, updates);
    setProfile((prev) => (prev ? { ...prev, ...updates } : prev));
  };

  const handleDiscussWithAI = (story: Story) => {
    setActiveStory(null);
    setAiInitialPrompt(
      `I just read a story in "${story.category}" titled "${story.title}". Can we reflect on the emotions and dynamics behind it?`
    );
    navigate('companion');
  };

  const handleOpenStoryById = (storyId: string) => {
    const found = allStories.find((s) => s.id === storyId);
    if (found) {
      setActiveStory(found);
    } else {
      navigate('explore');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#08070B] text-[#F5F3FF]">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        isSignedIn={Boolean(authReady && user)}
        penName={profile?.penName}
      />

      <main className="flex-1 animate-page-enter" key={currentPage}>
        {currentPage === 'home' && (
          <HomePage
            stories={allStories}
            likedIds={likedIds}
            savedIds={savedIds}
            onNavigate={navigate}
            onSelectCategory={(cat) => setSelectedCategory(cat)}
            onOpenStory={setActiveStory}
            onToggleLike={handleToggleLike}
            onToggleSave={handleToggleSave}
          />
        )}

        {currentPage === 'explore' && (
          <ExplorePage
            stories={allStories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            likedIds={likedIds}
            savedIds={savedIds}
            onOpenStory={setActiveStory}
            onToggleLike={handleToggleLike}
            onToggleSave={handleToggleSave}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'share' && (
          <ShareStoryPage
            isSignedIn={Boolean(user)}
            defaultPenName={profile?.penName || ''}
            onSignIn={() => handleGoogleSignIn()}
            onPublishStory={handlePublishStory}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'companion' && (
          <CompanionPage
            initialPrompt={aiInitialPrompt}
            onConsumeInitialPrompt={() => setAiInitialPrompt('')}
          />
        )}

        {currentPage === 'membership' && (
          <MembershipPage isSignedIn={Boolean(user)} onNavigate={navigate} />
        )}

        {currentPage === 'auth' && (
          <AuthPage
            isSignedIn={Boolean(user)}
            penName={profile?.penName}
            onGoogleAuth={handleGoogleSignIn}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'profile' && (
          <ProfilePage
            isSignedIn={Boolean(user)}
            profile={profile}
            myStories={myStories}
            bookmarks={bookmarks}
            onSaveProfile={handleSaveProfile}
            onDeleteStory={handleDeleteStory}
            onOpenStoryById={handleOpenStoryById}
            onSignOut={handleSignOut}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'privacy' && <PrivacyPage />}
        {currentPage === 'terms' && <TermsPage />}
      </main>

      <Footer onNavigate={navigate} />

      <StoryReaderModal
        story={activeStory}
        isLiked={activeStory ? likedIds.has(activeStory.id) : false}
        isSaved={activeStory ? savedIds.has(activeStory.id) : false}
        onClose={() => setActiveStory(null)}
        onToggleLike={handleToggleLike}
        onToggleSave={handleToggleSave}
        onDiscussWithAI={handleDiscussWithAI}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 rounded-xl bg-[#181424] border border-purple-400/40 px-4 py-3 text-xs sm:text-sm text-purple-100 shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppShell />
    </ErrorBoundary>
  );
}
