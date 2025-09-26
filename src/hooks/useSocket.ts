import { useEffect, useCallback } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { socketService } from '@/services/socket/socketService';
import { Message, ChatRoom } from '@/types';

export const useSocket = () => {
  const dispatch = useAppDispatch();
  const { token, isAuthenticated } = useAppSelector((state) => state.auth);

  // Connect to socket when authenticated
  useEffect(() => {
    if (isAuthenticated && token) {
      socketService.connect(token);
    } else {
      socketService.disconnect();
    }

    return () => {
      socketService.disconnect();
    };
  }, [isAuthenticated, token]);

  // Socket event handlers
  const handleNewMessage = useCallback((message: Message) => {
    // Handle new message
    console.log('New message received:', message);
    // You can dispatch actions here to update your state
  }, []);

  const handleUserOnline = useCallback((userId: string) => {
    console.log('User online:', userId);
    // Handle user online status
  }, []);

  const handleUserOffline = useCallback((userId: string) => {
    console.log('User offline:', userId);
    // Handle user offline status
  }, []);

  const handleNewNotification = useCallback((notification: any) => {
    console.log('New notification:', notification);
    // Handle new notification
  }, []);

  // Set up event listeners
  useEffect(() => {
    socketService.on('message:new', handleNewMessage);
    socketService.on('user:online', handleUserOnline);
    socketService.on('user:offline', handleUserOffline);
    socketService.on('notification:new', handleNewNotification);

    return () => {
      socketService.off('message:new', handleNewMessage);
      socketService.off('user:online', handleUserOnline);
      socketService.off('user:offline', handleUserOffline);
      socketService.off('notification:new', handleNewNotification);
    };
  }, [handleNewMessage, handleUserOnline, handleUserOffline, handleNewNotification]);

  // Socket methods
  const joinChatRoom = useCallback((roomId: string) => {
    socketService.joinChatRoom(roomId);
  }, []);

  const leaveChatRoom = useCallback((roomId: string) => {
    socketService.leaveChatRoom(roomId);
  }, []);

  const sendMessage = useCallback((roomId: string, content: string) => {
    socketService.sendMessage(roomId, content);
  }, []);

  const startTyping = useCallback((roomId: string) => {
    socketService.startTyping(roomId);
  }, []);

  const stopTyping = useCallback((roomId: string) => {
    socketService.stopTyping(roomId);
  }, []);

  const setUserOnline = useCallback(() => {
    socketService.setUserOnline();
  }, []);

  const setUserOffline = useCallback(() => {
    socketService.setUserOffline();
  }, []);

  const getConnectionStatus = useCallback(() => {
    return socketService.getConnectionStatus();
  }, []);

  return {
    joinChatRoom,
    leaveChatRoom,
    sendMessage,
    startTyping,
    stopTyping,
    setUserOnline,
    setUserOffline,
    getConnectionStatus,
  };
};
