import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BookService } from '@features/books/services/book.service';
import { Book } from '@core/models/book.model';

/**
 * Component displaying detailed information about a single book
 */
@Component({
    selector: 'app-book-detail',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './book-detail.component.html',
    styleUrls: ['./book-detail.component.scss'],
})
export class BookDetailComponent implements OnInit {
    private readonly bookService = inject(BookService);
    private readonly route = inject(ActivatedRoute);
    private readonly router = inject(Router);

    book = signal<Book | null>(null);
    errorMessage = signal<string | null>(null);

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadBook(+id);
        }
    }

    /**
     * Loads book details from the API
     */
    private loadBook(id: number): void {
        this.bookService.loadBook(id).subscribe({
            next: (book) => {
                this.book.set(book);
            },
            error: (err) => {
                this.errorMessage.set(err.message || 'Failed to load book');
                console.error('Error loading book:', err);
            },
        });
    }

    /**
     * Deletes the current book after confirmation
     */
    onDelete(): void {
        const currentBook = this.book();
        if (!currentBook || !currentBook.id) return;

        const confirmed = confirm(
            `Are you sure you want to delete "${currentBook.title}"?`
        );

        if (confirmed) {
            this.bookService.deleteBook(currentBook.id).subscribe({
                next: () => {
                    this.router.navigate(['/books']);
                },
                error: (err) => {
                    this.errorMessage.set(err.message || 'Failed to delete book');
                    console.error('Error deleting book:', err);
                },
            });
        }
    }
}
