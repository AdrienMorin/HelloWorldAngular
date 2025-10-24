import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

/**
 * Intercepts HTTP errors and provides centralized error handling
 */
export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
    const router = inject(Router);

    return next(req).pipe(
        catchError((error: HttpErrorResponse) => {
            let errorMessage = 'An unknown error occurred';

            if (error.error instanceof ErrorEvent) {
                // Client-side error
                errorMessage = `Client Error: ${error.error.message}`;
            } else {
                // Server-side error
                errorMessage = `Server Error (${error.status}): ${
                    error.error?.message || error.message
                }`;

                // Handle specific status codes
                switch (error.status) {
                    case 404:
                        console.warn('Resource not found:', req.url);
                        break;
                    case 500:
                        console.error('Server error:', error);
                        break;
                    case 0:
                        errorMessage = 'Unable to connect to server. Please check your connection.';
                        break;
                }
            }

            // Log error for debugging
            console.error('HTTP Error:', {
                url: req.url,
                status: error.status,
                message: errorMessage,
                error: error.error,
            });

            return throwError(() => ({ message: errorMessage, originalError: error }));
        })
    );
};
