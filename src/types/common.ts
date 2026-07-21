/** A value that has not finished loading, failed, or is ready. */
export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

export interface AsyncState<T> {
  status: AsyncStatus;
  data: T | null;
  error: string | null;
}

/** Standard shape for anything with a stable identity, used across
 * gallery items, filters, presets, and layers in later stages. */
export interface Identifiable {
  id: string;
}

export type NotificationVariant = 'info' | 'success' | 'warning' | 'error';
