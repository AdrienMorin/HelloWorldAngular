import { Routes } from '@angular/router';

/**
 * Routes configuration for books feature module
 */
export const BOOK_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./pages/book-list/book-list.component').then((m) => m.BookListComponent),
    },
    {
        path: 'new',
        loadComponent: () =>
            import('./pages/book-form/book-form.component').then((m) => m.BookFormComponent),
    },
    {
        path: 'edit/:id',
        loadComponent: () =>
            import('./pages/book-form/book-form.component').then((m) => m.BookFormComponent),
    },
    {
        path: ':id',
        loadComponent: () =>
            import('./pages/book-detail/book-detail.component').then(
                (m) => m.BookDetailComponent
            ),
    },
];
