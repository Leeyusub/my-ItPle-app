import { io, Socket } from 'socket.io-client';
import { SOCKET_URL } from '@/constants';
import { SocketEvents } from '@/types';

class SocketService {
  private socket: Socket | null = null;
  private isConnected = false;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;

  // Event listeners
  private eventListeners: Map<string, Function[]> = new Map();

  constructor() {
    this.setupEventHandlers();
  }

  private setupEventHandlers() {
    // Connection event handlers
    this.on('connect', () => {
      console.log('Socket connected');
      this.isConnected = true;
      this.reconnectAttempts = 0;
    });

    this.on('disconnect', (reason) => {
      console.log('Socket disconnected:', reason);
      this.isConnected = false;
      
      if (reason === 'io server disconnect') {
        // Server disconnected, try to reconnect
        this.handleReconnect();
      }
    });

    this.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
      this.handleReconnect();
    });
  }

  private handleReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);
      
      console.log(`Attempting to reconnect in ${delay}ms (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
      
      setTimeout(() => {
        this.connect();
      }, delay);
    } else {
      console.error('Max reconnection attempts reached');
    }
  }

  // Connect to socket server
  connect(token?: string) {
    if (this.socket?.connected) {
      return;
    }

    const options = {
      auth: {
        token: token || this.getStoredToken(),
      },
      transports: ['websocket', 'polling'],
      timeout: 20000,
    };

    this.socket = io(SOCKET_URL, options);
    this.setupSocketEventHandlers();
  }

  private setupSocketEventHandlers() {
    if (!this.socket) return;

    // Re-emit all socket events to our event system
    this.socket.onAny((eventName, ...args) => {
      this.emit(eventName, ...args);
    });
  }

  // Disconnect from socket server
  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
    }
  }

  // Emit event to server
  emit(event: string, data?: any) {
    if (this.socket?.connected) {
      this.socket.emit(event, data);
    } else {
      console.warn('Socket not connected, cannot emit event:', event);
    }
  }

  // Listen to events from server
  on(event: string, callback: Function) {
    if (!this.eventListeners.has(event)) {
      this.eventListeners.set(event, []);
    }
    this.eventListeners.get(event)!.push(callback);

    // Also listen on socket if connected
    if (this.socket) {
      this.socket.on(event, callback);
    }
  }

  // Remove event listener
  off(event: string, callback?: Function) {
    if (callback) {
      const listeners = this.eventListeners.get(event);
      if (listeners) {
        const index = listeners.indexOf(callback);
        if (index > -1) {
          listeners.splice(index, 1);
        }
      }
    } else {
      this.eventListeners.delete(event);
    }

    if (this.socket) {
      if (callback) {
        this.socket.off(event, callback);
      } else {
        this.socket.removeAllListeners(event);
      }
    }
  }

  // Emit event to local listeners
  private emit(event: string, ...args: any[]) {
    const listeners = this.eventListeners.get(event);
    if (listeners) {
      listeners.forEach(callback => callback(...args));
    }
  }

  // Get connection status
  getConnectionStatus() {
    return {
      isConnected: this.isConnected,
      reconnectAttempts: this.reconnectAttempts,
    };
  }

  // Get stored token (implement based on your storage solution)
  private getStoredToken(): string | null {
    // This should be implemented to get token from storage
    return null;
  }

  // Chat specific methods
  joinChatRoom(roomId: string) {
    this.emit('join_room', { roomId });
  }

  leaveChatRoom(roomId: string) {
    this.emit('leave_room', { roomId });
  }

  sendMessage(roomId: string, content: string) {
    this.emit('send_message', { roomId, content });
  }

  // Typing indicators
  startTyping(roomId: string) {
    this.emit('typing_start', { roomId });
  }

  stopTyping(roomId: string) {
    this.emit('typing_stop', { roomId });
  }

  // User presence
  setUserOnline() {
    this.emit('user_online');
  }

  setUserOffline() {
    this.emit('user_offline');
  }
}

export const socketService = new SocketService();
export default socketService;
