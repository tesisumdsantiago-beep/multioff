import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';

export function useFormSubmit<T, R = unknown>(
  mutationFn: (data: T) => Promise<R>,
  options?: Omit<UseMutationOptions<R, Error, T>, 'mutationFn'>
) {
  const mutation = useMutation<R, Error, T>({
    mutationFn,
    ...options,
  });

  return {
    ...mutation,
    isSubmitting: mutation.isPending,
    error: mutation.error?.message || null,
    setError: (message: string) => {
      console.error('Error setting:', message);
    },
    handleSubmit: mutation.mutateAsync,
  };
}