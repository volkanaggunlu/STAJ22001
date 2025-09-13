"use client"

import { useFormState, useFormStatus } from "react-dom"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { signup } from "@/lib/auth/actions"
import { Checkbox } from "../ui/checkbox"

export function SignupForm() {
  const [state, action] = useFormState(signup, undefined)
  const { pending } = useFormStatus();

  return (
    <form action={action} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="first-name">İsim</Label>
          <Input
            id="first-name"
            name="name"
            type="text"
            required
          />
          {state?.errors?.name && <p className="text-destructive text-sm">{state.errors.name}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="last-name">Soyisim</Label>
          <Input
            id="surname"
            name="surname"
            type="text"
            required
          />
          {state?.errors?.surname && <p className="text-destructive text-sm">{state.errors.surname}</p>}
        </div>
      </div>
      <div>
        <Label htmlFor="email">E-posta</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
        />
        {state?.errors?.email && <p className="text-destructive text-sm">{state.errors.email}</p>}
      </div>
      <div>
        <Label htmlFor="phone">Telefon</Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          required
        />
        {state?.errors?.phone && <p className="text-destructive text-sm">{state.errors.phone}</p>}
      </div>
      <div>
        <Label htmlFor="password">Şifre</Label>
        <Input
          id="password"
          name="password"
          type="password"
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
      <div className="flex items-center space-x-3">
        <Checkbox
          id="newsletter"
          name="newsletter"
          className="data-[state=checked]:bg-primary"
          defaultChecked={true}
          aria-label="Newsletter subscription checkbox"
        />
        <div className="grid gap-1.5 leading-none">
          <Label
            htmlFor="newsletter"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Kampanya ve güncellemelerden haberdar olmak istiyorum
          </Label>
        </div>
      </div>
      <Button aria-disabled={pending} type="submit" className="w-full">
        {pending ? "Kayıt Yapılıyor..." : "Kayıt Ol"}
      </Button>
      {state?.error && <p className="text-destructive text-sm">{state.error}</p>}
    </form>
  )
}
