import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { getUser } from "@/lib/auth/actions"
import { getUserSession } from "@/lib/auth/session";
import { Mail, Phone, User } from "lucide-react"
import { redirect } from "next/navigation";

export default async function Component() {
  let user;
  if (await getUserSession()) {
    user = await getUser();
  } else {
    redirect('/login');
  }



  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-indigo-200 flex items-center justify-center p-4">
      <Card className="w-full max-w-3xl bg-white/80 backdrop-blur-sm shadow-xl">
        <CardHeader className="relative h-48 bg-gradient-to-r from-purple-400 to-indigo-500 rounded-t-lg">
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
            <Avatar className="w-32 h-32 border-4 border-white shadow-lg">
              <AvatarImage src={user.avatarUrl} alt={`${user.name} ${user.surname}`} />
              <AvatarFallback>{user.name[0].toUpperCase()}{user.surname[0].toUpperCase()}</AvatarFallback>
            </Avatar>
          </div>
        </CardHeader>
        <CardContent className="pt-20 pb-10 px-6">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
            {user.name.split(' ').map((word: string) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')} {user.surname.split(' ').map((word: string) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
          </h1>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-gray-700">
              <Mail className="w-5 h-5 text-indigo-500" />
              <span>{user.email}</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-700">
              <Phone className="w-5 h-5 text-indigo-500" />
              <span>{user.phone}</span>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-gray-200">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">Sipariş Geçmişi</h2>
            <p className="text-gray-600 italic">Yakında...</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}