import { LoginForm } from '@/features/auth/login-form/ui'
import { Shield } from 'lucide-react'

export function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-sm space-y-6 rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
        <div className="space-y-4 text-center">
          <div className="flex items-center justify-center gap-2">
            <Shield className="h-6 w-6 text-gray-900" />
            <span className="text-xl font-bold tracking-tight text-gray-900">
              auth-min
            </span>
          </div>
          <div className="space-y-1">
            <h1 className="text-lg font-semibold text-gray-900">Login</h1>
            <p className="text-sm text-gray-500">
              Entre com suas credenciais para acessar o sistema
            </p>
          </div>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
