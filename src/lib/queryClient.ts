import { QueryClient } from '@tanstack/react-query';

/**
 * Single shared QueryClient instance.
 *
 * Defaults favor an offline-first, locally processed app: queries don't
 * aggressively refetch on window focus (there is rarely a remote source of
 * truth to refetch from at this stage), and failures don't retry forever
 * against APIs that may not exist yet.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      gcTime: 5 * 60 * 1000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
    mutations: {
      retry: 0,
    },
  },
});
