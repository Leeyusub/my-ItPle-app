import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { store, persistor } from '@/store/store';
import AppNavigator from '@/navigation/AppNavigator';
import { useNotifications } from '@/hooks/useNotifications';
import { useSocket } from '@/hooks/useSocket';
import { Colors } from '@/constants';
import { logger } from '@/utils/logger';

// App content component
const AppContent: React.FC = () => {
  // Initialize notifications
  useNotifications();

  // Initialize socket
  useSocket();

  // Initialize app
  useEffect(() => {
    logger.info('App initialized');
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppNavigator />
        <StatusBar style="dark" backgroundColor={Colors.background} />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

// Main App component
const App: React.FC = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AppContent />
      </PersistGate>
    </Provider>
  );
};

export default App;
