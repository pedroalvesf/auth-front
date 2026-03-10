import { apiClient } from '@/shared/api/client'
import { getDeviceHeaders } from '@/shared/lib/device-headers'
import type { RegisterRequest, AuthResponse } from '@/shared/api/auth'

export async function registerApi(
  data: RegisterRequest,
): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>('/auth/user', data, {
    headers: getDeviceHeaders(),
  })
  return response.data
}
