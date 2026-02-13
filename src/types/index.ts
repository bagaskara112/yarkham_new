// ============================================
// YARKHAM DECOR - TypeScript Types
// ============================================

// ---------- Auth ----------
export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    name: string;
    secretKey: string;
}

export interface AuthResponse {
    access_token: string;
}

export interface User {
    id: string;
    email: string;
    name: string;
    role: 'ADMIN' | 'USER';
    createdAt: string;
}

// ---------- Category ----------
export interface Category {
    id: string;
    name: string;
    slug: string;
    createdAt: string;
    updatedAt: string;
}

export interface CreateCategoryDto {
    name: string;
    slug: string;
}

export interface UpdateCategoryDto {
    name?: string;
    slug?: string;
}

// ---------- Product ----------
export interface Product {
    id: string;
    name: string;
    slug: string;
    description?: string;
    material?: string;
    dimensions?: string;
    stock: number;
    isFeatured: boolean;
    images?: string;
    categoryId: string;
    category?: Category;
    createdAt: string;
    updatedAt: string;
}

export interface CreateProductDto {
    name: string;
    slug: string;
    description?: string;
    material?: string;
    dimensions?: string;
    stock?: number;
    isFeatured?: boolean;
    categoryId: string;
}

export interface UpdateProductDto {
    name?: string;
    slug?: string;
    description?: string;
    material?: string;
    dimensions?: string;
    stock?: number;
    isFeatured?: boolean;
    categoryId?: string;
}

// ---------- Query Params ----------
export interface ProductQueryParams {
    page?: number;
    limit?: number;
    search?: string;
    category?: string;
    material?: string;
    sort?: 'asc' | 'desc';
}

// ---------- Pagination ----------
export interface PaginationMeta {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export interface PaginatedResponse<T> {
    data: T[];
    meta: PaginationMeta;
}

// ---------- API Response ----------
export interface ApiError {
    message: string;
    statusCode: number;
    error?: string;
}
