const STORAGE_PREFIX = 'durva_revision_'

export function getStorageItem(key, fallback = null) {
  try {
    const item = localStorage.getItem(STORAGE_PREFIX + key)
    return item ? JSON.parse(item) : fallback
  } catch {
    return fallback
  }
}

export function setStorageItem(key, value) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value))
  } catch (e) {
    console.warn('Storage write failed:', e)
  }
}

export function removeStorageItem(key) {
  localStorage.removeItem(STORAGE_PREFIX + key)
}

export const STORAGE_KEYS = {
  PROGRESS: 'progress',
  BOOKMARKS: 'bookmarks',
  SETTINGS: 'settings',
  NOTES: 'notes',
  RECENT: 'recent',
  DAILY: 'daily',
  FAVORITES: 'favorites',
  QUIZ_HISTORY: 'quiz_history',
}
