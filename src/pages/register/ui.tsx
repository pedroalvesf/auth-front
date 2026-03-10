import { RegisterForm } from '@/features/auth/register-form/ui'
import { Link } from '@tanstack/react-router'
import { Shield } from 'lucide-react'

export function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-sm space-y-6 rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
        <div className="space-y-4 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 transition-opacity hover:opacity-70"
          >
            <Shield className="h-6 w-6 text-gray-900" />
            <span className="text-xl font-bold tracking-tight text-gray-900">
              auth-min
            </span>
          </Link>
          <div className="space-y-1">
            <h1 className="text-lg font-semibold text-gray-900">
              Criar conta
            </h1>
            <p className="text-sm text-gray-500">
              Preencha os dados abaixo para se registrar
            </p>
          </div>
        </div>
        <RegisterForm />
      </div>
    </div>
  )
}
