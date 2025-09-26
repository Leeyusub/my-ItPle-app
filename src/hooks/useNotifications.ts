import { useEffect, useState } from 'react';
import { notificationService } from '@/services/notifications/notificationService';
import { Notification } from '@/types';

export const useNotifications = () => {
  const [expoPushToken, setExpoPushToken] = useState<string | null>(null);
  const [permissions, setPermissions] = useState<any>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize notifications
  useEffect(() => {
    const initializeNotifications = async () => {
      try {
        const success = await notificationService.initialize();
        setIsInitialized(success);
        
        if (success) {
          const token = notificationService.getExpoPushToken();
          setExpoPushToken(token);
          
          const perms = await notificationService.getPermissions();
          setPermissions(perms);
        }
      } catch (error) {
        console.error('Failed to initialize notifications:', error);
        setIsInitialized(false);
      }
    };

    initializeNotifications();

    // Cleanup on unmount
    return () => {
      notificationService.cleanup();
    };
  }, []);

  // Send local notification
  const sendLocalNotification = async (title: string, body: string, data?: any) => {
    try {
      await notificationService.sendLocalNotification(title, body, data);
    } catch (error) {
      console.error('Failed to send local notification:', error);
    }
  };

  // Schedule notification
  const scheduleNotification = async (
    title: string,
    body: string,
    trigger: any,
    data?: any
  ) => {
    try {
      await notificationService.scheduleNotification(title, body, trigger, data);
    } catch (error) {
      console.error('Failed to schedule notification:', error);
    }
  };

  // Cancel all notifications
  const cancelAllNotifications = async () => {
    try {
      await notificationService.cancelAllNotifications();
    } catch (error) {
      console.error('Failed to cancel notifications:', error);
    }
  };

  // Request permissions
  const requestPermissions = async () => {
    try {
      const perms = await notificationService.requestPermissions();
      setPermissions(perms);
      return perms;
    } catch (error) {
      console.error('Failed to request permissions:', error);
      return null;
    }
  };

  return {
    expoPushToken,
    permissions,
    isInitialized,
    sendLocalNotification,
    scheduleNotification,
    cancelAllNotifications,
    requestPermissions,
  };
};
