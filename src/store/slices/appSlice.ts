import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AppState {
  isLoading: boolean;
  isOnboardingCompleted: boolean;
  networkStatus: 'online' | 'offline';
  theme: 'light' | 'dark';
  language: string;
  notifications: {
    enabled: boolean;
    push: boolean;
    email: boolean;
  };
}

const initialState: AppState = {
  isLoading: false,
  isOnboardingCompleted: false,
  networkStatus: 'online',
  theme: 'light',
  language: 'ko',
  notifications: {
    enabled: true,
    push: true,
    email: false,
  },
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setOnboardingCompleted: (state, action: PayloadAction<boolean>) => {
      state.isOnboardingCompleted = action.payload;
    },
    setNetworkStatus: (state, action: PayloadAction<'online' | 'offline'>) => {
      state.networkStatus = action.payload;
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },
    setLanguage: (state, action: PayloadAction<string>) => {
      state.language = action.payload;
    },
    setNotificationSettings: (state, action: PayloadAction<Partial<AppState['notifications']>>) => {
      state.notifications = { ...state.notifications, ...action.payload };
    },
    resetApp: () => initialState,
  },
});

export const {
  setLoading,
  setOnboardingCompleted,
  setNetworkStatus,
  setTheme,
  setLanguage,
  setNotificationSettings,
  resetApp,
} = appSlice.actions;

export default appSlice.reducer;
