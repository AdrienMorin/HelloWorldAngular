import { Injectable, inject, signal } from '@angular/core';
import { BookApiService } from '@core/services/book-api.service';
import { Book, BookCreateUpdateDto } from '@core/models/book.model';
import { Observable, tap } from 'rxjs';

/**
 * Facade service for book management
 * Provides state management and business logic
 */
@Injectable({
    providedIn: 'root',
})
export class BookService {
    private readonly bookApi = inject(BookApiService);

    // Reactive state using signals
    private readonly booksSignal = signal<Book[]>([]);
    private readonly selectedBookSignal = signal<Book | null>(null);

    readonly books = this.booksSignal.asReadonly();
    readonly selectedBook = this.selectedBookSignal.asReadonly();

    /**
     * Loads all books and updates state
     */
    loadBooks(): Observable<Book[]> {
        return this.bookApi.getAllBooks().pipe(
            tap((books) => {
                this.booksSignal.set(books);
            })
        );
    }

    /**
     * Loads a specific book by ID
     */
    loadBook(id: number): Observable<Book> {
        return this.bookApi.getBookById(id).pipe(
            tap((book) => {
                this.selectedBookSignal.set(book);
            })
        );
    }

    /**
     * Creates a new book and refreshes the list
     */
    createBook(book: BookCreateUpdateDto): Observable<Book> {
        return this.bookApi.createBook(book).pipe(
            tap(() => {
                // Refresh list after creation
                this.loadBooks().subscribe();
            })
        );
    }

    /**
     * Updates an existing book
     */
    updateBook(id: number, book: BookCreateUpdateDto): Observable<Book> {
        return this.bookApi.updateBook(id, book).pipe(
            tap((updatedBook) => {
                // Update local state
                const books = this.booksSignal();
                const index = books.findIndex((b) => b.id === id);
                if (index !== -1) {
                    const updatedBooks = [...books];
                    updatedBooks[index] = updatedBook;
                    this.booksSignal.set(updatedBooks);
                }
                this.selectedBookSignal.set(updatedBook);
            })
        );
    }

    /**
     * Deletes a book and removes it from state
     */
    deleteBook(id: number): Observable<void> {
        return this.bookApi.deleteBook(id).pipe(
            tap(() => {
                const books = this.booksSignal();
                this.booksSignal.set(books.filter((b) => b.id !== id));
                if (this.selectedBookSignal()?.id === id) {
                    this.selectedBookSignal.set(null);
                }
            })
        );
    }

    /**
     * Searches books by title
     */
    searchByTitle(title: string): Observable<Book[]> {
        return this.bookApi.searchByTitle(title).pipe(
            tap((books) => {
                this.booksSignal.set(books);
            })
        );
    }

    /**
     * Searches books by author
     */
    searchByAuthor(author: string): Observable<Book[]> {
        return this.bookApi.searchByAuthor(author).pipe(
            tap((books) => {
                this.booksSignal.set(books);
            })
        );
    }

    /**
     * Clears the selected book
     */
    clearSelection(): void {
        this.selectedBookSignal.set(null);
    }
}
