import { Playlist, Track, UserProfile } from '../types';

declare global {
  interface Window {
    firebase: any;
  }
}

export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyADdzSbSDQ6QZKC4etm_rux",
  authDomain: "max-fire-700b2.firebaseapp.com",
  projectId: "max-fire-700b2",
  storageBucket: "max-fire-700b2.firebasestorage.app",
  messagingSenderId: "756692446231",
  appId: "1:756692446231:web:61d3e197ecd95",
  measurementId: "G-4H9O58C34"
};

let app: any = null;
let auth: any = null;
let db: any = null;
let storage: any = null;

export function getFirebaseInstance() {
  if (typeof window === 'undefined' || !window.firebase) {
    return null;
  }
  if (!app) {
    try {
      if (!window.firebase.apps.length) {
        app = window.firebase.initializeApp(FIREBASE_CONFIG);
      } else {
        app = window.firebase.app();
      }
      auth = window.firebase.auth();
      db = window.firebase.firestore();
      storage = window.firebase.storage();
    } catch (err) {
      console.error('Failed to initialize Firebase:', err);
    }
  }
  return { app, auth, db, storage };
}

// Auth Helper Functions
export async function loginWithGoogle(): Promise<UserProfile | null> {
  try {
    const fb = getFirebaseInstance();
    if (!fb || !fb.auth) {
      return {
        uid: 'local_listener_user',
        email: 'listener@maxfire.app',
        displayName: 'MAX FIRE Listener',
        photoURL: ''
      };
    }
    const provider = new window.firebase.auth.GoogleAuthProvider();
    const result = await fb.auth.signInWithPopup(provider);
    const u = result.user;
    if (!u) return null;
    return {
      uid: u.uid,
      email: u.email,
      displayName: u.displayName,
      photoURL: u.photoURL
    };
  } catch (err: any) {
    console.warn("Google sign in notice - using local session fallback:", err.message || err);
    // Return local profile session fallback on invalid API key or closed popup
    return {
      uid: 'local_listener_user',
      email: 'listener@maxfire.app',
      displayName: 'MAX FIRE Listener',
      photoURL: ''
    };
  }
}

export async function logoutUser(): Promise<void> {
  const fb = getFirebaseInstance();
  if (fb && fb.auth) {
    await fb.auth.signOut();
  }
}

export function onAuthStateChanged(callback: (user: UserProfile | null) => void) {
  const fb = getFirebaseInstance();
  if (!fb || !fb.auth) {
    callback(null);
    return () => {};
  }
  return fb.auth.onAuthStateChanged((u: any) => {
    if (u) {
      callback({
        uid: u.uid,
        email: u.email,
        displayName: u.displayName,
        photoURL: u.photoURL
      });
    } else {
      callback(null);
    }
  });
}

// Firestore Playlists & Liked Songs Sync
export async function savePlaylistToFirestore(userId: string, playlist: Playlist): Promise<void> {
  const fb = getFirebaseInstance();
  if (!fb || !fb.db) return;
  try {
    await fb.db.collection('users').doc(userId).collection('playlists').doc(playlist.id).set({
      ...playlist,
      updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
    });
  } catch (err) {
    console.error("Error saving playlist to Firestore:", err);
  }
}

export async function getUserPlaylistsFromFirestore(userId: string): Promise<Playlist[]> {
  const fb = getFirebaseInstance();
  if (!fb || !fb.db) return [];
  try {
    const snapshot = await fb.db.collection('users').doc(userId).collection('playlists').get();
    const playlists: Playlist[] = [];
    snapshot.forEach((doc: any) => {
      playlists.push({ id: doc.id, ...doc.data() });
    });
    return playlists;
  } catch (err) {
    console.error("Error fetching playlists from Firestore:", err);
    return [];
  }
}

export async function saveLikedSongsToFirestore(userId: string, likedTracks: Track[]): Promise<void> {
  const fb = getFirebaseInstance();
  if (!fb || !fb.db) return;
  try {
    await fb.db.collection('users').doc(userId).collection('library').doc('likedSongs').set({
      tracks: likedTracks,
      updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
    });
  } catch (err) {
    console.error("Error saving liked songs to Firestore:", err);
  }
}

export async function getUserLikedSongsFromFirestore(userId: string): Promise<Track[]> {
  const fb = getFirebaseInstance();
  if (!fb || !fb.db) return [];
  try {
    const doc = await fb.db.collection('users').doc(userId).collection('library').doc('likedSongs').get();
    if (doc.exists) {
      return doc.data().tracks || [];
    }
    return [];
  } catch (err) {
    console.error("Error fetching liked songs from Firestore:", err);
    return [];
  }
}

// Firebase Storage for Uploaded Audio Files
export async function uploadAudioToStorage(userId: string, file: File): Promise<string | null> {
  const fb = getFirebaseInstance();
  if (!fb || !fb.storage) return null;
  try {
    const fileRef = fb.storage.ref().child(`users/${userId}/uploads/${Date.now()}_${file.name}`);
    const snapshot = await fileRef.put(file);
    const downloadUrl = await snapshot.ref.getDownloadURL();
    return downloadUrl;
  } catch (err) {
    console.error("Error uploading audio file to Firebase Storage:", err);
    return null;
  }
}
