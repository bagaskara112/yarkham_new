// ============================================
// YARKHAM DECOR - Products Service
// ============================================

import { api } from './api';
import type {
    Product,
    CreateProductDto,
    UpdateProductDto,
    ProductQueryParams,
    PaginatedResponse
} from '../types';

export const productsService = {
    async getAll(params?: ProductQueryParams): Promise<PaginatedResponse<Product>> {
        return api.get<PaginatedResponse<Product>>('/products', params as Record<string, string | number | boolean | undefined>);
    },

    async getBySlug(slug: string): Promise<Product> {
        return api.get<Product>(`/products/${slug}`);
    },

    async getFeatured(limit = 8): Promise<PaginatedResponse<Product>> {
        // Assuming featured products can be filtered via API
        // Fallback: fetch all and filter client-side
        return api.get<PaginatedResponse<Product>>('/products', { limit });
    },

    async create(data: CreateProductDto, image?: File): Promise<Product> {
        const formData = new FormData();

        Object.entries(data).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                formData.append(key, String(value));
            }
        });

        if (image) {
            formData.append('gambar', image);
        }

        return api.post<Product>('/products', formData);
    },

    async update(id: string, data: UpdateProductDto, image?: File): Promise<Product> {
        const formData = new FormData();

        Object.entries(data).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                formData.append(key, String(value));
            }
        });

        if (image) {
            formData.append('gambar', image);
        }

        return api.patch<Product>(`/products/${id}`, formData);
    },

    async delete(id: string): Promise<void> {
        return api.delete(`/products/${id}`);
    },
};
