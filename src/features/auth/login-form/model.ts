import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { loginApi } from './api'
import { useAuthStore } from '@/shared/model/auth-store'
import type { LoginRequest } from '@/shared/api/auth'
import type { AxiosError } from 'axios'
import type { ApiError } from '@/shared/api/types'

export function useLogin() {
  const setTokens = useAuthStore((s) => s.setTokens)
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: LoginRequest) => loginApi(data),
    onSuccess: (data) => {
      setTokens(data.accessToken, data.refreshToken)
      toast.success('Login realizado com sucesso!')
      navigate({ to: '/dashboard' })
    },
    onError: (error: AxiosError<ApiError>) => {
      const message =
        error.response?.data?.message ?? 'Erro ao realizar login'
      toast.error(message)
    },
  })
}
