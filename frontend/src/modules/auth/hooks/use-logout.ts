'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { logout } from '@/lib/api/auth'

// Hook owns DATA logic only (clearing cache).
// UI side effects (toast, redirect) belong in the component's mutate({ onSuccess }) call.
export function useLogout() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.clear()
    },
  })
}
