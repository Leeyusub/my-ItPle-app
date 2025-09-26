import { apiClient } from './index';
import { Post, ApiResponse, PaginatedResponse } from '@/types';

export interface CreatePostData {
  title: string;
  content: string;
  images?: string[];
}

export interface UpdatePostData {
  title?: string;
  content?: string;
  images?: string[];
}

export const postsApi = {
  // Get all posts
  getPosts: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    category?: string;
  }): Promise<ApiResponse<PaginatedResponse<Post>>> => {
    return apiClient.get('/posts', { params });
  },

  // Get post by ID
  getPost: async (id: string): Promise<ApiResponse<Post>> => {
    return apiClient.get(`/posts/${id}`);
  },

  // Create new post
  createPost: async (postData: CreatePostData): Promise<ApiResponse<Post>> => {
    return apiClient.post('/posts', postData);
  },

  // Update post
  updatePost: async (id: string, postData: UpdatePostData): Promise<ApiResponse<Post>> => {
    return apiClient.put(`/posts/${id}`, postData);
  },

  // Delete post
  deletePost: async (id: string): Promise<ApiResponse<null>> => {
    return apiClient.delete(`/posts/${id}`);
  },

  // Like post
  likePost: async (id: string): Promise<ApiResponse<null>> => {
    return apiClient.post(`/posts/${id}/like`);
  },

  // Unlike post
  unlikePost: async (id: string): Promise<ApiResponse<null>> => {
    return apiClient.delete(`/posts/${id}/like`);
  },

  // Get user's posts
  getUserPosts: async (userId: string, params?: {
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<PaginatedResponse<Post>>> => {
    return apiClient.get(`/users/${userId}/posts`, { params });
  },

  // Get liked posts
  getLikedPosts: async (params?: {
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<PaginatedResponse<Post>>> => {
    return apiClient.get('/posts/liked', { params });
  },
};
