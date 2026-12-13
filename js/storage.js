(function (global) {
  'use strict';

  // Preserve the exact storage key for backwards compatibility with existing saved data.
  const STORAGE_KEY = 'gratitude-space-data-v1';

  function createEmptyState() {
    return {
      days: {},
      entries: []
    };
  }

  function loadState() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyState();
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        typeof parsed === 'object' &&
        parsed.days &&
        typeof parsed.days === 'object' &&
        !Array.isArray(parsed.days) &&
        Array.isArray(parsed.entries)
      ) {
        return {
          days: parsed.days,
          entries: parsed.entries
        };
      }
    } catch (err) {
      console.warn('Could not read saved gratitude data from localStorage:', err);
    }
    return createEmptyState();
  }

  function saveState(data) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (err) {
      console.error('Could not save gratitude data to localStorage:', err);
      global.alert('Browser storage is unavailable. Please export or back up your data.');
      return false;
    }
  }

  global.GratitudeStorage = {
    STORAGE_KEY,
    loadState,
    saveState
  };
})(window);
