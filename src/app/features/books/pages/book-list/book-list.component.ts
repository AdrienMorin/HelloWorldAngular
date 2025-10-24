import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookService } from '@features/books/services/book.service';
import { Book } from '@core/models/book.model';

/**
 * Component displaying the list of all books with search functionality
 */
@Component({
    selector: 'app-book-list',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule],
    templateUrl: './book-list.component.html',
    styleUrls: ['./book-list.component.scss'],
})
export class BookListComponent implements OnInit {
    private readonly bookService = inject(BookService);

    books = this.bookService.books;
    searchTitle = signal('');
    searchAuthor = signal('');
    errorMessage = signal<string | null>(null);

    ngOnInit(): void {
        this.loadBooks();
    }

    /**
     * Loads all books from the API
     */
    loadBooks(): void {
        this.bookService.loadBooks().subscribe({
            error: (err) => {
                this.errorMessage.set(err.message || 'Failed to load books');
                console.error('Error loading books:', err);
            },
        });
    }

    /**
     * Searches books by title
     */
    onSearchByTitle(): void {
        const title = this.searchTitle().trim();
        if (!title) {
            this.loadBooks();
            return;
        }

        this.bookService.searchByTitle(title).subscribe({
            error: (err) => {
                this.errorMessage.set(err.message || 'Search failed');
                console.error('Error searching by title:', err);
            },
        });
    }

    /**
     * Searches books by author
     */
    onSearchByAuthor(): void {
        const author = this.searchAuthor().trim();
        if (!author) {
            this.loadBooks();
            return;
        }

        this.bookService.searchByAuthor(author).subscribe({
            error: (err) => {
                this.errorMessage.set(err.message || 'Search failed');
                console.error('Error searching by author:', err);
            },
        });
    }

    /**
     * Clears all search filters
     */
    clearSearch(): void {
        this.searchTitle.set('');
        this.searchAuthor.set('');
        this.loadBooks();
    }

    /**
     * Deletes a book after confirmation
     */
    onDelete(book: Book): void {
        if (!book.id) return;

        const confirmed = confirm(
            `Are you sure you want to delete "${book.title}" by ${book.author}?`
        );

        if (confirmed) {
            this.bookService.deleteBook(book.id).subscribe({
                next: () => {
                    this.errorMessage.set(null);
                },
                error: (err) => {
                    this.errorMessage.set(err.message || 'Failed to delete book');
                    console.error('Error deleting book:', err);
                },
            });
        }
    }

    /**
     * Track by function for ngFor optimization
     */
    trackByBookId(index: number, book: Book): number {
        return book.id || index;
    }
}
