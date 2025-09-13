"use client"

import { useFormState, useFormStatus } from "react-dom"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { login } from "@/lib/auth/actions"

export function LoginForm() {
  const [state, action] = useFormState(login, undefined)
  const { pending } = useFormStatus();

  return (
    <form action={action} className="space-y-4">
      <div>
        <Label htmlFor="email">E-posta</Label>
        <Input
          id="email"
          type="email"
          name="email"
          required
        />
        {state?.errors?.email && <p className="text-destructive text-sm">{state.errors.email}</p>}
      </div>
      <div>
        <Label htmlFor="password">Şifre</Label>
        <Input
          id="password"
          type="password"
          name="password"
          required
        />
        {state?.errors?.password && (
          <div className="text-sm text-destructive">
            <p>Şifrede olması gerekenler:</p>
            <ul>
              {state.errors.password.map((error) => (
                <li key={error}>- {error}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <Button type="submit" className="w-full">
        {pending ? "Giriş Yapılıyor..." : "Giriş Yap"}
      </Button>
      {state?.error && <p className="text-destructive text-sm">{state.error}</p>}
    </form>
  )
}