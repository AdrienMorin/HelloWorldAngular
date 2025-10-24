import { Injectable, signal } from '@angular/core';

/**
 * Service for managing application-wide loading state
 * Uses Angular signals for reactive state management
 */
@Injectable({
  providedIn: 'root',
})
export class LoadingService {
  private readonly loadingSignal = signal<boolean>(false);
  private requestCount = 0;

  readonly loading = this.loadingSignal.asReadonly();

  /**
   * Increments request counter and shows loading indicator
   */
  show(): void {
    this.requestCount++;
    this.loadingSignal.set(true);
  }

  /**
   * Decrements request counter and hides loading when no pending requests
   */
  hide(): void {
    this.requestCount = Math.max(0, this.requestCount - 1);
    if (this.requestCount === 0) {
      this.loadingSignal.set(false);
    }
  }

  /**
   * Force resets loading state
   */
  reset(): void {
    this.requestCount = 0;
    this.loadingSignal.set(false);
  }
}
