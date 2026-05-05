'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { signup, authKeys } from '@/lib/api/auth'

// Hook owns DATA logic only (cache seeding).
// UI side effects (toast, redirect) belong in the component's mutate({ onSuccess }) call.
export function useSignup() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: signup,
    onSuccess: (data) => {
      queryClient.setQueryData(authKeys.currentUser(), data.user)
    },
  })
}
