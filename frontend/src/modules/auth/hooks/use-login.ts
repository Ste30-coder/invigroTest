'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { login, authKeys } from '@/lib/api/auth'

// Hook owns DATA logic only (cache seeding).
// UI side effects (toast, redirect) belong in the component's mutate({ onSuccess }) call
// so they can be scoped to the component's lifetime.
export function useLogin() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      queryClient.setQueryData(authKeys.currentUser(), data.user)
    },
  })
}
