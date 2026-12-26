import { configureStore, combineReducers } from '@reduxjs/toolkit';
import auth from './authSlice';
import habits from './habitsSlice';
import entries from './entriesSlice';
import achievements from './achievementsSlice';

const KEY = 'habit-tracker';

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? undefined;
  } catch {
    return undefined;
  }
}

export const store = configureStore({
  reducer: combineReducers({ auth, habits, entries, achievements }),
  preloadedState: loadState(),
});

// Save after every change
store.subscribe(() => {
  localStorage.setItem(KEY, JSON.stringify(store.getState()));
});
