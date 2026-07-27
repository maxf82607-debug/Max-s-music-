import { Track } from '../types';

const DB_NAME = 'MAXFIRE_OfflineDB';
const DB_VERSION = 1;
const STORE_NAME = 'offline_tracks';

interface StoredOfflineTrack {
  id: string;
  metadata: Track;
  blob: Blob;
  downloadedAt: number;
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error('IndexedDB not supported on this browser'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
  });
}

/**
 * Downloads audio from track streamUrl or fileBlobUrl and saves it to IndexedDB
 */
export async function saveTrackOffline(track: Track): Promise<Track> {
  let blob: Blob;

  if (track.fileBlobUrl) {
    const res = await fetch(track.fileBlobUrl);
    blob = await res.blob();
  } else {
    const res = await fetch(track.streamUrl);
    if (!res.ok) throw new Error('Failed to fetch audio stream for offline saving');
    blob = await res.blob();
  }

  const db = await openDB();
  const tx = db.transaction(STORE_NAME, 'readwrite');
  const store = tx.objectStore(STORE_NAME);

  const localBlobUrl = URL.createObjectURL(blob);
  const downloadedTrack: Track = {
    ...track,
    isDownloaded: true,
    fileBlobUrl: localBlobUrl
  };

  const storedData: StoredOfflineTrack = {
    id: track.id,
    metadata: downloadedTrack,
    blob,
    downloadedAt: Date.now()
  };

  return new Promise((resolve, reject) => {
    const request = store.put(storedData);
    request.onsuccess = () => resolve(downloadedTrack);
    request.onerror = () => reject(request.error);
  });
}

export async function removeTrackOffline(trackId: string): Promise<void> {
  const db = await openDB();
  const tx = db.transaction(STORE_NAME, 'readwrite');
  const store = tx.objectStore(STORE_NAME);

  return new Promise((resolve, reject) => {
    const request = store.delete(trackId);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

export async function getAllOfflineTracks(): Promise<Track[]> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);

    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => {
        const records: StoredOfflineTrack[] = request.result || [];
        const tracks = records.map((rec) => {
          const blobUrl = URL.createObjectURL(rec.blob);
          return {
            ...rec.metadata,
            isDownloaded: true,
            fileBlobUrl: blobUrl,
            streamUrl: blobUrl
          };
        });
        resolve(tracks);
      };
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.warn('Could not load offline tracks from IndexedDB:', err);
    return [];
  }
}

export async function getOfflineAudioUrl(trackId: string): Promise<string | null> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);

    return new Promise((resolve, reject) => {
      const request = store.get(trackId);
      request.onsuccess = () => {
        const rec: StoredOfflineTrack | undefined = request.result;
        if (rec && rec.blob) {
          resolve(URL.createObjectURL(rec.blob));
        } else {
          resolve(null);
        }
      };
      request.onerror = () => reject(request.error);
    });
  } catch {
    return null;
  }
}
