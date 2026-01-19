import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';

export function useMutationForm<TData = unknown, TError = Error, TVariables = unknown>(
  options: UseMutationOptions<TData, TError, TVariables>
) {
  const mutation = useMutation(options);

  return {
    ...mutation,
    isSubmitting: mutation.isPending,
    handleSubmit: mutation.mutateAsync,
  };
}