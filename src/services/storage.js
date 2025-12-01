// Local storage utilities for tracking data
const STORAGE_KEY = 'easy_track_history';
const MAX_HISTORY_ITEMS = 10;

export const saveTrackingData = (trackingNumber, data) => {
  try {
    const history = getTrackingHistory();
    const newEntry = {
      id: Date.now(),
      trackingNumber,
      data,
      timestamp: new Date().toISOString(),
      status: data.status || 'Unknown'
    };

    // Add to beginning of array
    history.unshift(newEntry);

    // Keep only the most recent items
    const trimmedHistory = history.slice(0, MAX_HISTORY_ITEMS);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmedHistory));
    return true;
  } catch (error) {
    console.error('Failed to save tracking data:', error);
    return false;
  }
};

export const getTrackingHistory = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load tracking history:', error);
    return [];
  }
};

export const clearTrackingHistory = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Failed to clear tracking history:', error);
    return false;
  }
};

export const getLastTrackingData = () => {
  const history = getTrackingHistory();
  return history.length > 0 ? history[0] : null;
};