import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, throwError, timeout } from 'rxjs';
import { environment } from '@environments/environment';
import { Book, BookCreateUpdateDto, BookSearchParams } from '@core/models/book.model';

/**
 * Service for interacting with the Book API
 * Handles all HTTP requests related to book management
 */
@Injectable({
  providedIn: 'root',
})
export class BookApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/books`;
  private readonly timeout = environment.apiTimeout;

  /**
   * Retrieves all books from the API
   */
  getAllBooks(): Observable<Book[]> {
    return this.http
      .get<Book[]>(this.baseUrl)
      .pipe(timeout(this.timeout), catchError(this.handleError));
  }

  /**
   * Retrieves a single book by ID
   */
  getBookById(id: number): Observable<Book> {
    return this.http
      .get<Book>(`${this.baseUrl}/${id}`)
      .pipe(timeout(this.timeout), catchError(this.handleError));
  }

  /**
   * Creates a new book
   */
  createBook(book: BookCreateUpdateDto): Observable<Book> {
    return this.http
      .post<Book>(this.baseUrl, book)
      .pipe(timeout(this.timeout), catchError(this.handleError));
  }

  /**
   * Updates an existing book
   */
  updateBook(id: number, book: BookCreateUpdateDto): Observable<Book> {
    return this.http
      .put<Book>(`${this.baseUrl}/${id}`, book)
      .pipe(timeout(this.timeout), catchError(this.handleError));
  }

  /**
   * Deletes a book by ID
   */
  deleteBook(id: number): Observable<void> {
    return this.http
      .delete<void>(`${this.baseUrl}/${id}`)
      .pipe(timeout(this.timeout), catchError(this.handleError));
  }

  /**
   * Searches books by title
   */
  searchByTitle(title: string): Observable<Book[]> {
    const params = new HttpParams().set('title', title);
    return this.http
      .get<Book[]>(`${this.baseUrl}/search/title`, { params })
      .pipe(timeout(this.timeout), catchError(this.handleError));
  }

  /**
   * Searches books by author
   */
  searchByAuthor(author: string): Observable<Book[]> {
    const params = new HttpParams().set('author', author);
    return this.http
      .get<Book[]>(`${this.baseUrl}/search/author`, { params })
      .pipe(timeout(this.timeout), catchError(this.handleError));
  }

  /**
   * Generic search method supporting multiple parameters
   */
  searchBooks(params: BookSearchParams): Observable<Book[]> {
    if (params.title) {
      return this.searchByTitle(params.title);
    }
    if (params.author) {
      return this.searchByAuthor(params.author);
    }
    return this.getAllBooks();
  }

  /**
   * Centralized error handling
   */
  private handleError(error: any): Observable<never> {
    console.error('API Error:', error);
    return throwError(() => error);
  }
}
