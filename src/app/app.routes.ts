import { Routes } from '@angular/router';

/**
 * Main application routes configuration
 */
export const routes: Routes = [
  {
    path: '',
    redirectTo: '/books',
    pathMatch: 'full',
  },
  {
    path: 'books',
    loadChildren: () =>
      import('./features/books/books.routes').then((m) => m.BOOK_ROUTES),
  },
  {
    path: '**',
    redirectTo: '/books',
  },
];
