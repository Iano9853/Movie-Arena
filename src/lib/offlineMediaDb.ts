/**
 * IndexedDB Offline Media Vault
 * Stores actual downloaded MP4/audio Blobs inside the browser/PWA for 100% offline playback
 * without needing external file managers or an active internet connection.
 */

const DB_NAME = "movie_arena_offline_vault";
const DB_VERSION = 1;
const STORE_NAME = "media_blobs";

export interface OfflineVaultRecord {
  id: string;
  title: string;
  mimeType: string;
  sizeBytes: number;
  quality?: string;
  media_type?: string;
  poster_path?: string;
  imdb_id?: string;
  savedAt: number;
  blob: Blob;
}

function openVaultDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("Offline browser storage is not supported on this device."));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error("Could not open offline storage."));
  });
}

export async function saveOfflineMediaBlob(record: OfflineVaultRecord): Promise<void> {
  const db = await openVaultDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.put(record);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      const err = tx.error;
      db.close();
      reject(err || new Error("Failed to save media to offline vault."));
    };
  });
}

export async function getOfflineMediaBlob(id: string): Promise<OfflineVaultRecord | null> {
  if (!id) return null;
  try {
    const db = await openVaultDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(id);
      req.onsuccess = () => {
        db.close();
        resolve((req.result as OfflineVaultRecord) || null);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    return null;
  }
}

export async function listOfflineMediaSummaries(): Promise<
  Array<Omit<OfflineVaultRecord, "blob">>
> {
  try {
    const db = await openVaultDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const items: Array<Omit<OfflineVaultRecord, "blob">> = [];
      const cursorReq = store.openCursor();
      cursorReq.onsuccess = () => {
        const cursor = cursorReq.result;
        if (cursor) {
          const val = cursor.value as OfflineVaultRecord;
          items.push({
            id: val.id,
            title: val.title,
            mimeType: val.mimeType,
            sizeBytes: val.sizeBytes,
            quality: val.quality,
            media_type: val.media_type,
            poster_path: val.poster_path,
            imdb_id: val.imdb_id,
            savedAt: val.savedAt,
          });
          cursor.continue();
        } else {
          db.close();
          resolve(items);
        }
      };
      cursorReq.onerror = () => {
        db.close();
        resolve([]);
      };
    });
  } catch {
    return [];
  }
}

export async function deleteOfflineMediaBlob(id: string): Promise<void> {
  if (!id) return;
  try {
    const db = await openVaultDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    });
  } catch {}
}

export async function clearOfflineMediaBlobs(): Promise<void> {
  try {
    const db = await openVaultDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    });
  } catch {}
}

export function formatByteSize(bytes: number): string {
  if (!bytes || bytes <= 0) return "0 MB";
  if (bytes >= 1024 * 1024 * 1024) {
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  }
  return `${Math.max(0.1, bytes / (1024 * 1024)).toFixed(1)} MB`;
}
