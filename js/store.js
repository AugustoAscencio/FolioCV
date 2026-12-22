/* Local-only persistence: IndexedDB with localStorage and in-memory fallbacks. */
(function (global) {
  'use strict';
  const DB_NAME = 'foliocv';
  const DB_VERSION = 2;
  const STORE = 'cvs';
  const SETTINGS_STORE = 'settings';
  const FALLBACK_KEY = 'foliocv.library.v1';
  const SETTINGS_FALLBACK_PREFIX = 'openpass.setting.';
  let databasePromise = null;
  let useFallback = !global.indexedDB;
  const memory = new Map();
  const settingsMemory = new Map();
  let fallbackLoaded = false;

  function openDatabase() {
    if (useFallback) return Promise.reject(new Error('IndexedDB unavailable'));
    if (!databasePromise) {
      databasePromise = new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = () => {
          const db = request.result;
          if (!db.objectStoreNames.contains(STORE)) {
            const store = db.createObjectStore(STORE, { keyPath: 'id' });
            store.createIndex('updatedAt', 'updatedAt');
          }
          if (!db.objectStoreNames.contains(SETTINGS_STORE)) {
            db.createObjectStore(SETTINGS_STORE, { keyPath: 'key' });
          }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error('Could not open local database'));
        request.onblocked = () => reject(new Error('Local database is blocked'));
      }).catch(error => { useFallback = true; throw error; });
    }
    return databasePromise;
  }

  function readFallback() {
    if (!fallbackLoaded) {
      try {
        const stored = JSON.parse(localStorage.getItem(FALLBACK_KEY) || '[]');
        if (Array.isArray(stored)) {
          memory.clear();
          for (const record of stored) if (record && record.id) memory.set(record.id, record);
        }
      } catch (_) { /* Memory remains available when localStorage is blocked. */ }
      fallbackLoaded = true;
    }
    return [...memory.values()];
  }

  function writeFallback(records) {
    memory.clear();
    for (const record of records) if (record && record.id) memory.set(record.id, record);
    try { localStorage.setItem(FALLBACK_KEY, JSON.stringify(records)); } catch (_) { /* Quota/private mode: keep the in-memory copy. */ }
  }

  async function fallbackOperation(action, value) {
    const records = readFallback();
    if (action === 'list') return records;
    if (action === 'get') return records.find(record => record.id === value) || null;
    if (action === 'put') {
      const index = records.findIndex(record => record.id === value.id);
      if (index >= 0) records[index] = value; else records.push(value);
    }
    if (action === 'delete') {
      const index = records.findIndex(record => record.id === value);
      if (index >= 0) records.splice(index, 1);
    }
    if (action === 'clear') records.splice(0, records.length);
    writeFallback(records);
    return action === 'list' ? records : value;
  }

  async function operation(action, value) {
    if (useFallback) return fallbackOperation(action, value);
    try {
      const db = await openDatabase();
      return await new Promise((resolve, reject) => {
        const mode = action === 'list' || action === 'get' ? 'readonly' : 'readwrite';
        const transaction = db.transaction(STORE, mode);
        const store = transaction.objectStore(STORE);
        let request;
        if (action === 'list') request = store.getAll();
        if (action === 'get') request = store.get(value);
        if (action === 'put') request = store.put(value);
        if (action === 'delete') request = store.delete(value);
        if (action === 'clear') request = store.clear();
        request.onsuccess = () => resolve(action === 'get' ? request.result || null : request.result);
        request.onerror = () => reject(request.error);
      });
    } catch (error) {
      useFallback = true;
      return fallbackOperation(action, value);
    }
  }

  async function getSetting(key) {
    if (useFallback) {
      if (settingsMemory.has(key)) return settingsMemory.get(key);
      try {
        const raw = localStorage.getItem(SETTINGS_FALLBACK_PREFIX + key);
        if (raw !== null) {
          const parsed = JSON.parse(raw);
          settingsMemory.set(key, parsed);
          return parsed;
        }
      } catch (_) { /* ignore */ }
      return null;
    }
    try {
      const db = await openDatabase();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(SETTINGS_STORE, 'readonly');
        const req = tx.objectStore(SETTINGS_STORE).get(key);
        req.onsuccess = () => resolve(req.result ? req.result.value : null);
        req.onerror = () => reject(req.error);
      });
    } catch (_) {
      useFallback = true;
      return getSetting(key);
    }
  }

  async function setSetting(key, value) {
    settingsMemory.set(key, value);
    if (useFallback) {
      try {
        if (value === null || value === undefined) localStorage.removeItem(SETTINGS_FALLBACK_PREFIX + key);
        else localStorage.setItem(SETTINGS_FALLBACK_PREFIX + key, JSON.stringify(value));
      } catch (_) { /* ignore */ }
      return value;
    }
    try {
      const db = await openDatabase();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(SETTINGS_STORE, 'readwrite');
        const store = tx.objectStore(SETTINGS_STORE);
        const req = (value === null || value === undefined) ? store.delete(key) : store.put({ key, value });
        req.onsuccess = () => resolve(value);
        req.onerror = () => reject(req.error);
      });
    } catch (_) {
      useFallback = true;
      return setSetting(key, value);
    }
  }

  async function list() {
    const records = await operation('list');
    return (records || []).sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
  }
  async function get(id) { return operation('get', id); }
  async function put(record) {
    const previous = await operation('get', record.id);
    const now = new Date().toISOString();
    const saved = { ...record, createdAt: previous?.createdAt || record.createdAt || now, updatedAt: now };
    await operation('put', saved);
    return saved;
  }
  async function remove(id) { return operation('delete', id); }
  async function clear() { return operation('clear'); }

  global.FolioStore = { list, get, put, remove, clear, getSetting, setSetting, get persistent() { return !useFallback || (() => { try { return Boolean(global.localStorage); } catch (_) { return false; } })(); } };
})(window);
