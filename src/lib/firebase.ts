import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type { BookmarkItem, Story, UserProfileData } from '../types';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

export async function signInWithGoogle(): Promise<User> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error: unknown) {
    const code =
      error && typeof error === 'object' && 'code' in error
        ? String((error as { code: unknown }).code)
        : '';
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      throw new Error('Sign-in popup was closed before completing.');
    }
    if (code === 'auth/popup-blocked') {
      throw new Error('Please allow popups in your browser to sign in with Google.');
    }
    throw error;
  }
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

function formatTimestamp(ts?: Timestamp | null): string {
  if (!ts || typeof ts.toDate !== 'function') return 'Just now';
  const date = ts.toDate();
  const diffMs = Date.now() - date.getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 2) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function getTimestampMillis(ts?: Timestamp | null): number {
  if (!ts || typeof ts.toMillis !== 'function') return 0;
  return ts.toMillis();
}

export async function fetchPublishedStories(): Promise<Story[]> {
  const path = 'stories';
  try {
    const q = query(
      collection(db, path),
      where('status', '==', 'published'),
      limit(50)
    );
    const snap = await getDocs(q);
    const docsWithTime = snap.docs.map((d) => {
      const data = d.data();
      const createdAt = data.createdAt as Timestamp | undefined;
      return {
        sortMs: getTimestampMillis(createdAt),
        story: {
          id: d.id,
          title: String(data.title ?? ''),
          excerpt: String(data.excerpt ?? ''),
          content: String(data.content ?? ''),
          category: String(data.category ?? 'Anonymous Stories'),
          penName: String(data.penName ?? 'Anonymous'),
          isAnonymous: Boolean(data.isAnonymous),
          status: (data.status === 'draft' ? 'draft' : 'published') as 'published' | 'draft',
          readMinutes: Number(data.readMinutes ?? 3),
          likesCount: Number(data.likesCount ?? 0),
          authorId: String(data.authorId ?? ''),
          createdAtLabel: formatTimestamp(createdAt),
        },
      };
    });
    docsWithTime.sort((a, b) => b.sortMs - a.sortMs);
    return docsWithTime.map((item) => item.story);
  } catch (error) {
    console.warn('Could not load remote stories yet:', error);
    return [];
  }
}

export async function fetchUserStories(uid: string): Promise<Story[]> {
  const path = 'stories';
  try {
    const q = query(
      collection(db, path),
      where('authorId', '==', uid),
      limit(40)
    );
    const snap = await getDocs(q);
    const docsWithTime = snap.docs.map((d) => {
      const data = d.data();
      const createdAt = data.createdAt as Timestamp | undefined;
      return {
        sortMs: getTimestampMillis(createdAt),
        story: {
          id: d.id,
          title: String(data.title ?? ''),
          excerpt: String(data.excerpt ?? ''),
          content: String(data.content ?? ''),
          category: String(data.category ?? 'Anonymous Stories'),
          penName: String(data.penName ?? 'Anonymous'),
          isAnonymous: Boolean(data.isAnonymous),
          status: (data.status === 'draft' ? 'draft' : 'published') as 'published' | 'draft',
          readMinutes: Number(data.readMinutes ?? 3),
          likesCount: Number(data.likesCount ?? 0),
          authorId: String(data.authorId ?? ''),
          createdAtLabel: formatTimestamp(createdAt),
        },
      };
    });
    docsWithTime.sort((a, b) => b.sortMs - a.sortMs);
    return docsWithTime.map((item) => item.story);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createStoryInFirestore(input: {
  uid: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  penName: string;
  isAnonymous: boolean;
}): Promise<Story> {
  const storyRef = doc(collection(db, 'stories'));
  const path = `stories/${storyRef.id}`;
  const cleanTitle = input.title.trim().slice(0, 140);
  const cleanContent = input.content.trim().slice(0, 6000);
  const cleanExcerpt = (
    input.excerpt.trim() ||
    cleanContent.replace(/\s+/g, ' ').slice(0, 180)
  ).slice(0, 280);
  const cleanPenName = input.isAnonymous
    ? 'Anonymous'
    : (input.penName.trim() || 'Midnight Reader').slice(0, 40);
  const words = cleanContent.split(/\s+/).filter(Boolean).length;
  const readMinutes = Math.max(1, Math.min(30, Math.round(words / 180) || 1));

  try {
    await setDoc(storyRef, {
      title: cleanTitle,
      excerpt: cleanExcerpt,
      content: cleanContent,
      category: input.category.slice(0, 80),
      penName: cleanPenName,
      isAnonymous: input.isAnonymous,
      status: 'published',
      readMinutes,
      likesCount: 0,
      authorId: input.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return {
      id: storyRef.id,
      title: cleanTitle,
      excerpt: cleanExcerpt,
      content: cleanContent,
      category: input.category,
      penName: cleanPenName,
      isAnonymous: input.isAnonymous,
      status: 'published',
      readMinutes,
      likesCount: 0,
      authorId: input.uid,
      createdAtLabel: 'Just now',
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteStoryInFirestore(storyId: string): Promise<void> {
  const path = `stories/${storyId}`;
  try {
    await deleteDoc(doc(db, 'stories', storyId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function ensureUserProfile(
  user: User,
  preferredPenName?: string
): Promise<UserProfileData> {
  const profileRef = doc(db, 'users', user.uid);
  const privateRef = doc(db, 'users', user.uid, 'private', 'info');
  const path = `users/${user.uid}`;

  try {
    const snap = await getDoc(profileRef);
    if (snap.exists()) {
      const data = snap.data();
      return {
        uid: user.uid,
        penName: String(data.penName ?? 'Midnight Reader'),
        bio: String(data.bio ?? ''),
        favoriteCategory: String(data.favoriteCategory ?? 'Personal Thoughts'),
        membershipTier: 'free',
      };
    }

    const defaultAlias = (
      preferredPenName?.trim() ||
      `Velvet_${user.uid.slice(0, 5)}`
    ).slice(0, 40);

    const batch = writeBatch(db);
    batch.set(profileRef, {
      uid: user.uid,
      penName: defaultAlias,
      bio: 'Exploring honest thoughts and quiet stories in DESIRE SPACE.',
      favoriteCategory: 'Personal Thoughts',
      membershipTier: 'free',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    batch.set(privateRef, {
      uid: user.uid,
      email: (user.email || 'private@lovia.local').slice(0, 200),
      ageConfirmed18Plus: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await batch.commit();

    return {
      uid: user.uid,
      penName: defaultAlias,
      bio: 'Exploring honest thoughts and quiet stories in DESIRE SPACE.',
      favoriteCategory: 'Personal Thoughts',
      membershipTier: 'free',
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateUserProfileInFirestore(
  uid: string,
  updates: { penName: string; bio: string; favoriteCategory: string }
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      penName: updates.penName.trim().slice(0, 40),
      bio: updates.bio.trim().slice(0, 300),
      favoriteCategory: updates.favoriteCategory.slice(0, 80),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchUserBookmarks(uid: string): Promise<BookmarkItem[]> {
  const path = `users/${uid}/bookmarks`;
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        storyId: String(data.storyId ?? d.id),
        title: String(data.title ?? ''),
        category: String(data.category ?? ''),
        penName: String(data.penName ?? 'Anonymous'),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function toggleBookmarkInFirestore(
  uid: string,
  story: Story,
  currentlySaved: boolean
): Promise<void> {
  const path = `users/${uid}/bookmarks/${story.id}`;
  const ref = doc(db, 'users', uid, 'bookmarks', story.id);
  try {
    if (currentlySaved) {
      await deleteDoc(ref);
    } else {
      await setDoc(ref, {
        storyId: story.id,
        title: story.title.slice(0, 140),
        category: story.category.slice(0, 80),
        penName: story.penName.slice(0, 40),
        savedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchUserLikes(uid: string): Promise<string[]> {
  const path = `users/${uid}/likes`;
  try {
    const q = query(collection(db, path), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.id);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function toggleStoryLikeInFirestore(
  uid: string,
  story: Story,
  currentlyLiked: boolean
): Promise<void> {
  const likeRef = doc(db, 'users', uid, 'likes', story.id);
  const storyRef = doc(db, 'stories', story.id);
  const path = `stories/${story.id}`;
  try {
    const batch = writeBatch(db);
    if (currentlyLiked) {
      batch.delete(likeRef);
      batch.update(storyRef, {
        likesCount: Math.max(0, story.likesCount - 1),
        updatedAt: serverTimestamp(),
      });
    } else {
      batch.set(likeRef, {
        storyId: story.id,
        createdAt: serverTimestamp(),
      });
      batch.update(storyRef, {
        likesCount: story.likesCount + 1,
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
