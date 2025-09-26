export { Colors } from './colors';
export { Theme } from './theme';

// App Constants
export const APP_NAME = 'ItPle App';
export const APP_VERSION = '1.0.0';

// API Constants
export const API_BASE_URL = __DEV__ 
  ? 'http://localhost:3000/api' 
  : 'https://api.itple.com';

// Socket Constants
export const SOCKET_URL = __DEV__ 
  ? 'http://localhost:3000' 
  : 'https://api.itple.com';

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_DATA: 'user_data',
  ONBOARDING_COMPLETED: 'onboarding_completed',
  PREFERENCES: 'preferences',
} as const;

// Navigation Constants
export const NAVIGATION_KEYS = {
  HOME: 'Home',
  MAP: 'Map',
  NEW_POST: 'NewPost',
  CHAT: 'Chat',
  PROFILE: 'Profile',
} as const;

// Tab Icons
export const TAB_ICONS = {
  HOME: 'home',
  MAP: 'map',
  NEW_POST: 'plus-circle',
  CHAT: 'message-circle',
  PROFILE: 'user',
} as const;
