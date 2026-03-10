import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from '@tanstack/react-router'
import { Loader2, Eye, EyeOff } from 'lucide-react'
import { useLogin } from './model'
import type { LoginRequest } from '@/shared/api/auth'

export function LoginForm() {
  const { register, handleSubmit, formState } = useForm<LoginRequest>()
  const login = useLogin()
  const [showPassword, setShowPassword] = useState(false)

  const onSubmit = (data: LoginRequest) => {
    login.mutate(data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="seu@email.com"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder:text-gray-400 focus:border-gray-500 focus:ring-1 focus:ring-gray-500 focus:outline-none"
          {...register('email', {
            required: 'Email é obrigatório',
          })}
        />
        {formState.errors.email && (
          <p className="text-sm text-red-500">
            {formState.errors.email.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="password"
          className="text-sm font-medium text-gray-700"
        >
          Senha
        </label>
        <div className="relative">
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="••••••••"
            className="w-full rounded-md border border-gray-300 px-3 py-2 pr-10 text-sm placeholder:text-gray-400 focus:border-gray-500 focus:ring-1 focus:ring-gray-500 focus:outline-none"
            {...register('password', {
              required: 'Senha é obrigatória',
            })}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
        {formState.errors.password && (
          <p className="text-sm text-red-500">
            {formState.errors.password.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={login.isPending}
        className="flex w-full items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
      >
        {login.isPending ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : null}
        Entrar
      </button>

      <p className="text-center text-sm text-gray-600">
        Não tem conta?{' '}
        <Link to="/register" className="font-medium text-gray-900 underline">
          Criar conta
        </Link>
      </p>
    </form>
  )
}
