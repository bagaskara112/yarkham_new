// ============================================
// YARKHAM DECOR - Auth Service
// ============================================

import { api } from './api';
import type { AuthResponse, LoginRequest, RegisterRequest, User } from '../types';

const TOKEN_KEY = 'access_token';

export const authService = {
    async login(credentials: LoginRequest): Promise<AuthResponse> {
        const response = await api.post<AuthResponse>('/auth/login', credentials);
        if (response.access_token) {
            localStorage.setItem(TOKEN_KEY, response.access_token);
        }
        return response;
    },

    async register(data: RegisterRequest): Promise<User> {
        return api.post<User>('/auth/register', data);
    },

    logout(): void {
        localStorage.removeItem(TOKEN_KEY);
    },

    getToken(): string | null {
        return localStorage.getItem(TOKEN_KEY);
    },

    isAuthenticated(): boolean {
        const token = this.getToken();
        if (!token) return false;

        try {
            // Decode JWT and check expiry
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload.exp * 1000 > Date.now();
        } catch {
            return false;
        }
    },

    getCurrentUser(): { sub: string; email: string; role: string } | null {
        const token = this.getToken();
        if (!token) return null;

        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return {
                sub: payload.sub,
                email: payload.email,
                role: payload.role,
            };
        } catch {
            return null;
        }
    },
};
