import { SignupForm } from "@/components/auth/signup-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"

import Link from "next/link"

export default function SignupPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Kayıt Ol</CardTitle>
        <CardDescription>Yeni bir hesap oluştur</CardDescription>
      </CardHeader>
      <CardContent>
        <SignupForm />
      </CardContent>
      <CardFooter>
        <p className="text-sm text-text-color">Hesabın var mı? <Link className="text-secondary-color" href="/login">Giriş Yap!</Link></p>
      </CardFooter>
    </Card>
  )
}