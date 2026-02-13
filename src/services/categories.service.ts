// ============================================
// YARKHAM DECOR - Categories Service
// ============================================

import { api } from './api';
import type { Category, CreateCategoryDto, UpdateCategoryDto } from '../types';

export const categoriesService = {
    async getAll(): Promise<Category[]> {
        return api.get<Category[]>('/categories');
    },

    async getBySlug(slug: string): Promise<Category> {
        return api.get<Category>(`/categories/${slug}`);
    },

    async create(data: CreateCategoryDto): Promise<Category> {
        return api.post<Category>('/categories', data);
    },

    async update(id: string, data: UpdateCategoryDto): Promise<Category> {
        return api.patch<Category>(`/categories/${id}`, data);
    },

    async delete(id: string): Promise<void> {
        return api.delete(`/categories/${id}`);
    },
};
