import { apiClient } from '@/shared/api/client'
import { getDeviceHeaders } from '@/shared/lib/device-headers'
import type { LoginRequest, AuthResponse } from '@/shared/api/auth'

export async function loginApi(data: LoginRequest): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>('/login', data, {
    headers: getDeviceHeaders(),
  })
  return response.data
}
