import { useState, useEffect } from 'react';
import {
  LEADERS,
  TRUST_ACTIVITIES,
  UPCOMING_EVENTS,
  GALLERY_ITEMS,
  DHAMMA_VIDEOS
} from '../data/trustData';

const STORAGE_KEYS = {
  leaders: 'rbjjt_live_leaders_v1',
  activities: 'rbjjt_live_activities_v1',
  events: 'rbjjt_live_events_v1',
  photos: 'rbjjt_live_photos_v1',
  videos: 'rbjjt_live_videos_v1',
  records: 'rbjjt_records'
};

const LIVE_EVENT_NAME = 'rbjjt:live-update';
const CHANNEL_NAME = 'rbjjt_portal_live_channel';
const IDB_NAME = 'rbjjt_media_db';
const IDB_STORE = 'media_blobs';

let broadcastChannel = null;
try {
  if (typeof BroadcastChannel !== 'undefined') {
    broadcastChannel = new BroadcastChannel(CHANNEL_NAME);
  }
} catch (e) {
  broadcastChannel = null;
}

function safeReadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeWriteJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
  notifyLiveUpdate(key);
}

export function notifyLiveUpdate(sourceKey = 'all') {
  try {
    window.dispatchEvent(new CustomEvent(LIVE_EVENT_NAME, { detail: { key: sourceKey } }));
  } catch (e) {}
  try {
    if (broadcastChannel) {
      broadcastChannel.postMessage({ key: sourceKey, ts: Date.now() });
    }
  } catch (e) {}
}

// ---------- IndexedDB Blob Store (for large uploaded Video / High-Res Files) ----------
function openMediaDB() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveMediaBlob(mediaKey, fileOrBlob) {
  const db = await openMediaDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(fileOrBlob, mediaKey);
    tx.oncomplete = () => resolve(mediaKey);
    tx.onerror = () => reject(tx.error);
  });
}

export async function getMediaBlobUrl(mediaKey) {
  if (!mediaKey) return null;
  try {
    const db = await openMediaDB();
    return await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(mediaKey);
      req.onsuccess = () => {
        if (req.result instanceof Blob) {
          resolve(URL.createObjectURL(req.result));
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    });
  } catch (e) {
    return null;
  }
}

export async function deleteMediaBlob(mediaKey) {
  if (!mediaKey) return;
  try {
    const db = await openMediaDB();
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).delete(mediaKey);
  } catch (e) {}
}

// Compress uploaded images cleanly via Canvas so photos load fast and persist reliably
export function compressImageFile(file, maxWidth = 1100, quality = 0.82) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('कृपया केवल मान्य छवि (JPG/PNG/WebP) फ़ाइल चुनें।'));
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const ratio = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.round(img.width * ratio);
        const h = Math.round(img.height * ratio);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => reject(new Error('फ़ोटो पढ़ने में त्रुटि आई।'));
      img.src = ev.target.result;
    };
    reader.onerror = () => reject(new Error('फ़ाइल लोड नहीं हो सकी।'));
    reader.readAsDataURL(file);
  });
}

// Convert YouTube watch/short/share URL to embeddable iframe URL if applicable
export function parseVideoSource(url) {
  if (!url || typeof url !== 'string') return { kind: 'mp4', src: '' };
  const trimmed = url.trim();
  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch && ytMatch[1]) {
    return {
      kind: 'youtube',
      src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`,
      videoId: ytMatch[1]
    };
  }
  return { kind: 'mp4', src: trimmed };
}

// Normalize defaults with stable IDs and merge custom uploaded items cleanly (uploaded first!)
const DEFAULT_LEADERS_WITH_IDS = LEADERS.map((item, idx) => ({
  id: `default-leader-${idx + 1}`,
  isDefault: true,
  ...item
}));

export function getLiveLeaders() {
  const custom = safeReadJSON(STORAGE_KEYS.leaders, []);
  const hiddenIds = safeReadJSON('rbjjt_hidden_defaults_leaders_v1', []);
  const activeDefaults = DEFAULT_LEADERS_WITH_IDS.filter((l) => !hiddenIds.includes(l.id));
  return [...custom, ...activeDefaults];
}

export function addLiveLeader(leader) {
  const custom = safeReadJSON(STORAGE_KEYS.leaders, []);
  const entry = {
    id: `leader-${Date.now()}`,
    isCustom: true,
    createdAt: new Date().toISOString(),
    ...leader
  };
  safeWriteJSON(STORAGE_KEYS.leaders, [entry, ...custom]);
  return entry;
}

export function deleteLiveLeader(id) {
  if (String(id).startsWith('default-leader-')) {
    const hidden = safeReadJSON('rbjjt_hidden_defaults_leaders_v1', []);
    if (!hidden.includes(id)) {
      safeWriteJSON('rbjjt_hidden_defaults_leaders_v1', [...hidden, id]);
    }
  } else {
    const custom = safeReadJSON(STORAGE_KEYS.leaders, []);
    safeWriteJSON(
      STORAGE_KEYS.leaders,
      custom.filter((l) => l.id !== id)
    );
  }
}

export function getLiveActivities() {
  const custom = safeReadJSON(STORAGE_KEYS.activities, []);
  const hiddenIds = safeReadJSON('rbjjt_hidden_defaults_activities_v1', []);
  const activeDefaults = TRUST_ACTIVITIES.filter((a) => !hiddenIds.includes(a.id));
  return [...custom, ...activeDefaults];
}

export function addLiveActivity(activity) {
  const custom = safeReadJSON(STORAGE_KEYS.activities, []);
  const entry = {
    id: `act-${Date.now()}`,
    isCustom: true,
    createdAt: new Date().toISOString(),
    ...activity
  };
  safeWriteJSON(STORAGE_KEYS.activities, [entry, ...custom]);
  return entry;
}

export function deleteLiveActivity(id) {
  const custom = safeReadJSON(STORAGE_KEYS.activities, []);
  const existsInCustom = custom.some((a) => a.id === id);
  if (existsInCustom) {
    safeWriteJSON(
      STORAGE_KEYS.activities,
      custom.filter((a) => a.id !== id)
    );
  } else {
    const hidden = safeReadJSON('rbjjt_hidden_defaults_activities_v1', []);
    if (!hidden.includes(id)) {
      safeWriteJSON('rbjjt_hidden_defaults_activities_v1', [...hidden, id]);
    }
  }
}

export function getLiveEvents() {
  const custom = safeReadJSON(STORAGE_KEYS.events, []);
  const hiddenIds = safeReadJSON('rbjjt_hidden_defaults_events_v1', []);
  const activeDefaults = UPCOMING_EVENTS.filter((ev) => !hiddenIds.includes(String(ev.id)));
  return [...custom, ...activeDefaults];
}

export function addLiveEvent(eventItem) {
  const custom = safeReadJSON(STORAGE_KEYS.events, []);
  const entry = {
    id: `ev-${Date.now()}`,
    isCustom: true,
    createdAt: new Date().toISOString(),
    ...eventItem
  };
  safeWriteJSON(STORAGE_KEYS.events, [entry, ...custom]);
  return entry;
}

export function deleteLiveEvent(id) {
  const custom = safeReadJSON(STORAGE_KEYS.events, []);
  if (custom.some((ev) => String(ev.id) === String(id))) {
    safeWriteJSON(
      STORAGE_KEYS.events,
      custom.filter((ev) => String(ev.id) !== String(id))
    );
  } else {
    const hidden = safeReadJSON('rbjjt_hidden_defaults_events_v1', []);
    if (!hidden.includes(String(id))) {
      safeWriteJSON('rbjjt_hidden_defaults_events_v1', [...hidden, String(id)]);
    }
  }
}

export function getLivePhotos() {
  const custom = safeReadJSON(STORAGE_KEYS.photos, []);
  const hiddenIds = safeReadJSON('rbjjt_hidden_defaults_photos_v1', []);
  const activeDefaults = GALLERY_ITEMS.filter((p) => !hiddenIds.includes(String(p.id)));
  return [...custom, ...activeDefaults];
}

export function addLivePhoto(photo) {
  const custom = safeReadJSON(STORAGE_KEYS.photos, []);
  const entry = {
    id: `photo-${Date.now()}-${Math.floor(Math.random() * 999)}`,
    isCustom: true,
    createdAt: new Date().toISOString(),
    ...photo
  };
  safeWriteJSON(STORAGE_KEYS.photos, [entry, ...custom]);
  return entry;
}

export function deleteLivePhoto(id) {
  const custom = safeReadJSON(STORAGE_KEYS.photos, []);
  if (custom.some((p) => String(p.id) === String(id))) {
    safeWriteJSON(
      STORAGE_KEYS.photos,
      custom.filter((p) => String(p.id) !== String(id))
    );
  } else {
    const hidden = safeReadJSON('rbjjt_hidden_defaults_photos_v1', []);
    if (!hidden.includes(String(id))) {
      safeWriteJSON('rbjjt_hidden_defaults_photos_v1', [...hidden, String(id)]);
    }
  }
}

export function getLiveVideos() {
  const custom = safeReadJSON(STORAGE_KEYS.videos, []);
  const hiddenIds = safeReadJSON('rbjjt_hidden_defaults_videos_v1', []);
  const activeDefaults = DHAMMA_VIDEOS.filter((v) => !hiddenIds.includes(String(v.id)));
  return [...custom, ...activeDefaults];
}

export function addLiveVideo(video) {
  const custom = safeReadJSON(STORAGE_KEYS.videos, []);
  const entry = {
    id: `video-${Date.now()}`,
    isCustom: true,
    createdAt: new Date().toISOString(),
    ...video
  };
  safeWriteJSON(STORAGE_KEYS.videos, [entry, ...custom]);
  return entry;
}

export async function deleteLiveVideo(id) {
  const custom = safeReadJSON(STORAGE_KEYS.videos, []);
  const target = custom.find((v) => String(v.id) === String(id));
  if (target) {
    if (target.mediaKey) {
      await deleteMediaBlob(target.mediaKey);
    }
    safeWriteJSON(
      STORAGE_KEYS.videos,
      custom.filter((v) => String(v.id) !== String(id))
    );
  } else {
    const hidden = safeReadJSON('rbjjt_hidden_defaults_videos_v1', []);
    if (!hidden.includes(String(id))) {
      safeWriteJSON('rbjjt_hidden_defaults_videos_v1', [...hidden, String(id)]);
    }
  }
}

export function resetAllLiveContent() {
  Object.values(STORAGE_KEYS).forEach((k) => {
    if (k !== STORAGE_KEYS.records) localStorage.removeItem(k);
  });
  [
    'rbjjt_hidden_defaults_leaders_v1',
    'rbjjt_hidden_defaults_activities_v1',
    'rbjjt_hidden_defaults_events_v1',
    'rbjjt_hidden_defaults_photos_v1',
    'rbjjt_hidden_defaults_videos_v1'
  ].forEach((k) => localStorage.removeItem(k));
  notifyLiveUpdate('reset');
}

export function exportLivePortalJSON() {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      leaders: safeReadJSON(STORAGE_KEYS.leaders, []),
      activities: safeReadJSON(STORAGE_KEYS.activities, []),
      events: safeReadJSON(STORAGE_KEYS.events, []),
      photos: safeReadJSON(STORAGE_KEYS.photos, []),
      videos: safeReadJSON(STORAGE_KEYS.videos, []).filter((v) => !v.mediaKey)
    },
    null,
    2
  );
}

// React Hook providing real-time reactive updates across same tab + other tabs
export function useLivePortalData() {
  const readSnapshot = () => ({
    leaders: getLiveLeaders(),
    activities: getLiveActivities(),
    events: getLiveEvents(),
    photos: getLivePhotos(),
    videos: getLiveVideos()
  });

  const [data, setData] = useState(readSnapshot);

  useEffect(() => {
    const refresh = () => setData(readSnapshot());
    window.addEventListener(LIVE_EVENT_NAME, refresh);
    window.addEventListener('storage', refresh);
    if (broadcastChannel) {
      broadcastChannel.addEventListener('message', refresh);
    }
    return () => {
      window.removeEventListener(LIVE_EVENT_NAME, refresh);
      window.removeEventListener('storage', refresh);
      if (broadcastChannel) {
        broadcastChannel.removeEventListener('message', refresh);
      }
    };
  }, []);

  return data;
}
