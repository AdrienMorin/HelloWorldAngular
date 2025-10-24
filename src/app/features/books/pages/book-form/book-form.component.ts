import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    FormBuilder,
    FormGroup,
    ReactiveFormsModule,
    Validators,
} from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { BookService } from '@features/books/services/book.service';
import { BookCreateUpdateDto } from '@core/models/book.model';

/**
 * Component for creating and editing books
 * Supports both create and edit modes based on route parameters
 */
@Component({
    selector: 'app-book-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './book-form.component.html',
    styleUrls: ['./book-form.component.scss'],
})
export class BookFormComponent implements OnInit {
    private readonly fb = inject(FormBuilder);
    private readonly bookService = inject(BookService);
    private readonly router = inject(Router);
    private readonly route = inject(ActivatedRoute);

    bookForm!: FormGroup;
    isEditMode = signal(false);
    bookId = signal<number | null>(null);
    errorMessage = signal<string | null>(null);
    isSubmitting = signal(false);

    ngOnInit(): void {
        this.initializeForm();
        this.checkEditMode();
    }

    /**
     * Initializes the form with validation rules
     */
    private initializeForm(): void {
        this.bookForm = this.fb.group({
            title: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(255)]],
            author: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
            isbn: [
                '',
                [
                    Validators.required,
                    Validators.pattern(/^(978|979)-\d{1,5}-\d{1,7}-\d{1,7}-\d{1}$/),
                ],
            ],
            publicationDate: ['', [Validators.required]],
            price: ['', [Validators.required, Validators.min(0)]],
            description: ['', [Validators.maxLength(1000)]],
            pages: ['', [Validators.min(1)]],
            publisher: ['', [Validators.maxLength(100)]],
        });
    }

    /**
     * Checks if component is in edit mode and loads book data
     */
    private checkEditMode(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.isEditMode.set(true);
            this.bookId.set(+id);
            this.loadBookData(+id);
        }
    }

    /**
     * Loads book data for editing
     */
    private loadBookData(id: number): void {
        this.bookService.loadBook(id).subscribe({
            next: (book) => {
                this.bookForm.patchValue({
                    title: book.title,
                    author: book.author,
                    isbn: book.isbn,
                    publicationDate: book.publicationDate,
                    price: book.price,
                    description: book.description || '',
                    pages: book.pages || '',
                    publisher: book.publisher || '',
                });
            },
            error: (err) => {
                this.errorMessage.set(err.message || 'Failed to load book');
                console.error('Error loading book:', err);
            },
        });
    }

    /**
     * Handles form submission for both create and update
     */
    onSubmit(): void {
        if (this.bookForm.invalid) {
            this.markFormGroupTouched(this.bookForm);
            return;
        }

        this.isSubmitting.set(true);
        this.errorMessage.set(null);

        const bookData: BookCreateUpdateDto = this.prepareBookData();

        const operation = this.isEditMode()
            ? this.bookService.updateBook(this.bookId()!, bookData)
            : this.bookService.createBook(bookData);

        operation.subscribe({
            next: () => {
                this.router.navigate(['/books']);
            },
            error: (err) => {
                this.errorMessage.set(err.message || 'Failed to save book');
                this.isSubmitting.set(false);
                console.error('Error saving book:', err);
            },
        });
    }

    /**
     * Prepares book data from form values
     */
    private prepareBookData(): BookCreateUpdateDto {
        const formValue = this.bookForm.value;
        return {
            title: formValue.title,
            author: formValue.author,
            isbn: formValue.isbn,
            publicationDate: formValue.publicationDate,
            price: parseFloat(formValue.price),
            description: formValue.description || undefined,
            pages: formValue.pages ? parseInt(formValue.pages, 10) : undefined,
            publisher: formValue.publisher || undefined,
        };
    }

    /**
     * Marks all form fields as touched to show validation errors
     */
    private markFormGroupTouched(formGroup: FormGroup): void {
        Object.keys(formGroup.controls).forEach((key) => {
            const control = formGroup.get(key);
            control?.markAsTouched();
        });
    }

    /**
     * Cancels form and navigates back to list
     */
    onCancel(): void {
        this.router.navigate(['/books']);
    }

    /**
     * Checks if a field has validation errors and has been touched
     */
    hasError(fieldName: string): boolean {
        const field = this.bookForm.get(fieldName);
        return !!(field && field.invalid && field.touched);
    }

    /**
     * Gets the error message for a specific field
     */
    getErrorMessage(fieldName: string): string {
        const field = this.bookForm.get(fieldName);
        if (!field || !field.errors) return '';

        const errors = field.errors;

        if (errors['required']) return `${this.getFieldLabel(fieldName)} is required`;
        if (errors['minlength'])
            return `${this.getFieldLabel(fieldName)} must be at least ${
                errors['minlength'].requiredLength
            } characters`;
        if (errors['maxlength'])
            return `${this.getFieldLabel(fieldName)} must not exceed ${
                errors['maxlength'].requiredLength
            } characters`;
        if (errors['min'])
            return `${this.getFieldLabel(fieldName)} must be at least ${errors['min'].min}`;
        if (errors['pattern'] && fieldName === 'isbn')
            return 'ISBN must be in format: 978-X-XXXX-XXXX-X or 979-X-XXXX-XXXX-X';

        return 'Invalid value';
    }

    /**
     * Returns human-readable field label
     */
    private getFieldLabel(fieldName: string): string {
        const labels: Record<string, string> = {
            title: 'Title',
            author: 'Author',
            isbn: 'ISBN',
            publicationDate: 'Publication Date',
            price: 'Price',
            description: 'Description',
            pages: 'Pages',
            publisher: 'Publisher',
        };
        return labels[fieldName] || fieldName;
    }
}
