/**
 * Book entity model matching the backend API
 */
export interface Book {
    id?: number;
    title: string;
    author: string;
    isbn: string;
    publicationDate: string; // ISO 8601 format: YYYY-MM-DD
    price: number;
    description?: string | null;
    pages?: number | null;
    publisher?: string | null;
    createdAt?: string;
    updatedAt?: string;
}

/**
 * DTO for creating/updating books
 */
export interface BookCreateUpdateDto {
    title: string;
    author: string;
    isbn: string;
    publicationDate: string;
    price: number;
    description?: string;
    pages?: number;
    publisher?: string;
}

/**
 * Search parameters for book queries
 */
export interface BookSearchParams {
    title?: string;
    author?: string;
}
