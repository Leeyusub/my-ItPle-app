import { apiClient } from './index';
import { ChatRoom, Message, ApiResponse, PaginatedResponse } from '@/types';

export interface CreateChatRoomData {
  name: string;
  participantIds: string[];
}

export interface SendMessageData {
  content: string;
  chatRoomId: string;
}

export const chatApi = {
  // Get chat rooms
  getChatRooms: async (params?: {
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<PaginatedResponse<ChatRoom>>> => {
    return apiClient.get('/chat/rooms', { params });
  },

  // Get chat room by ID
  getChatRoom: async (id: string): Promise<ApiResponse<ChatRoom>> => {
    return apiClient.get(`/chat/rooms/${id}`);
  },

  // Create chat room
  createChatRoom: async (roomData: CreateChatRoomData): Promise<ApiResponse<ChatRoom>> => {
    return apiClient.post('/chat/rooms', roomData);
  },

  // Update chat room
  updateChatRoom: async (id: string, roomData: Partial<CreateChatRoomData>): Promise<ApiResponse<ChatRoom>> => {
    return apiClient.put(`/chat/rooms/${id}`, roomData);
  },

  // Delete chat room
  deleteChatRoom: async (id: string): Promise<ApiResponse<null>> => {
    return apiClient.delete(`/chat/rooms/${id}`);
  },

  // Get messages
  getMessages: async (chatRoomId: string, params?: {
    page?: number;
    limit?: number;
    before?: string;
  }): Promise<ApiResponse<PaginatedResponse<Message>>> => {
    return apiClient.get(`/chat/rooms/${chatRoomId}/messages`, { params });
  },

  // Send message
  sendMessage: async (messageData: SendMessageData): Promise<ApiResponse<Message>> => {
    return apiClient.post('/chat/messages', messageData);
  },

  // Update message
  updateMessage: async (id: string, content: string): Promise<ApiResponse<Message>> => {
    return apiClient.put(`/chat/messages/${id}`, { content });
  },

  // Delete message
  deleteMessage: async (id: string): Promise<ApiResponse<null>> => {
    return apiClient.delete(`/chat/messages/${id}`);
  },

  // Mark messages as read
  markAsRead: async (chatRoomId: string, messageIds: string[]): Promise<ApiResponse<null>> => {
    return apiClient.post(`/chat/rooms/${chatRoomId}/read`, { messageIds });
  },

  // Add participant to chat room
  addParticipant: async (chatRoomId: string, userId: string): Promise<ApiResponse<null>> => {
    return apiClient.post(`/chat/rooms/${chatRoomId}/participants`, { userId });
  },

  // Remove participant from chat room
  removeParticipant: async (chatRoomId: string, userId: string): Promise<ApiResponse<null>> => {
    return apiClient.delete(`/chat/rooms/${chatRoomId}/participants/${userId}`);
  },
};
