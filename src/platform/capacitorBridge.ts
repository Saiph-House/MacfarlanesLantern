import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';

const IDB_NAME = 'MacFarlanesLanternOfflineDB';
const IDB_STORE = 'saves';
const IDB_VERSION = 1;

export function isNativeAndroid(): boolean {
  try {
    return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
  } catch {
    return false;
  }
}

/**
 * Registers the Android hardware Back button / predictive back gesture through Capacitor.
 * If the callback returns true, navigation was handled in-app (closing a modal or backing out of a screen).
 * Otherwise, on the Title Screen, the app gracefully minimizes to background.
 */
export function registerAndroidBackButtonHandler(onBack: () => boolean): () => void {
  if (!isNativeAndroid()) {
    return () => {};
  }

  let removed = false;
  let removeHandle: (() => Promise<void>) | null = null;

  CapApp.addListener('backButton', () => {
    const handled = onBack();
    if (!handled) {
      void CapApp.minimizeApp();
    }
  })
    .then((handle) => {
      if (removed) {
        void handle.remove();
      } else {
        removeHandle = () => handle.remove();
      }
    })
    .catch(() => {
      // Running outside native Capacitor runtime
    });

  return () => {
    removed = true;
    if (removeHandle) {
      void removeHandle();
    }
  };
}

function openOfflineDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const request = window.indexedDB.open(IDB_NAME, IDB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

/**
 * Mirrors serialized save snapshots to IndexedDB alongside localStorage so
 * Android WebView storage remains resilient offline across restarts.
 */
export async function writeOfflineSaveBackup(key: string, serialized: string): Promise<void> {
  const db = await openOfflineDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(serialized, key);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

export async function readOfflineSaveBackup(key: string): Promise<string | null> {
  const db = await openOfflineDb();
  if (!db) return null;
  return new Promise<string | null>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => {
        const value = typeof req.result === 'string' ? req.result : null;
        db.close();
        resolve(value);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    } catch {
      db.close();
      resolve(null);
    }
  });
}

export async function clearOfflineSaveBackup(key: string): Promise<void> {
  const db = await openOfflineDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(key);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}
