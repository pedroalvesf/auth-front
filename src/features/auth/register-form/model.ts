import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { registerApi } from './api'
import { useAuthStore } from '@/shared/model/auth-store'
import type { RegisterRequest } from '@/shared/api/auth'
import type { AxiosError } from 'axios'
import type { ApiError } from '@/shared/api/types'

export function useRegister() {
  const setTokens = useAuthStore((s) => s.setTokens)
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: RegisterRequest) => registerApi(data),
    onSuccess: (data) => {
      setTokens(data.accessToken, data.refreshToken)
      toast.success('Conta criada com sucesso!')
      navigate({ to: '/dashboard' })
    },
    onError: (error: AxiosError<ApiError>) => {
      const message =
        error.response?.data?.message ?? 'Erro ao criar conta'
      toast.error(message)
    },
  })
}
