import Constants from 'expo-constants';

interface EnvironmentConfig {
  API_BASE_URL: string;
  SOCKET_URL: string;
  APP_NAME: string;
  APP_VERSION: string;
  NODE_ENV: 'development' | 'production' | 'test';
  ENABLE_ANALYTICS: boolean;
  ENABLE_CRASH_REPORTING: boolean;
  ENABLE_PUSH_NOTIFICATIONS: boolean;
  GOOGLE_MAPS_API_KEY?: string;
  ONESIGNAL_APP_ID?: string;
  DEBUG_MODE: boolean;
  LOG_LEVEL: 'debug' | 'info' | 'warn' | 'error';
}

const getEnvironmentConfig = (): EnvironmentConfig => {
  const isDev = __DEV__;
  
  return {
    API_BASE_URL: isDev 
      ? 'http://localhost:3000/api' 
      : 'https://api.itple.com',
    SOCKET_URL: isDev 
      ? 'http://localhost:3000' 
      : 'https://api.itple.com',
    APP_NAME: 'ItPle App',
    APP_VERSION: '1.0.0',
    NODE_ENV: isDev ? 'development' : 'production',
    ENABLE_ANALYTICS: !isDev,
    ENABLE_CRASH_REPORTING: !isDev,
    ENABLE_PUSH_NOTIFICATIONS: true,
    GOOGLE_MAPS_API_KEY: Constants.expoConfig?.extra?.googleMapsApiKey,
    ONESIGNAL_APP_ID: Constants.expoConfig?.extra?.oneSignalAppId,
    DEBUG_MODE: isDev,
    LOG_LEVEL: isDev ? 'debug' : 'error',
  };
};

export const environment = getEnvironmentConfig();

// Validation
export const validateEnvironment = (): boolean => {
  const requiredKeys: (keyof EnvironmentConfig)[] = [
    'API_BASE_URL',
    'SOCKET_URL',
    'APP_NAME',
    'APP_VERSION',
  ];

  const missingKeys = requiredKeys.filter(key => !environment[key]);
  
  if (missingKeys.length > 0) {
    console.error('Missing required environment variables:', missingKeys);
    return false;
  }

  return true;
};

// Log environment info in development
if (environment.DEBUG_MODE) {
  console.log('Environment Config:', {
    API_BASE_URL: environment.API_BASE_URL,
    SOCKET_URL: environment.SOCKET_URL,
    NODE_ENV: environment.NODE_ENV,
    DEBUG_MODE: environment.DEBUG_MODE,
  });
}
