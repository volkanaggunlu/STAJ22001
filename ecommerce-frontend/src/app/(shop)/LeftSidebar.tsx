'use client'

import * as React from 'react'
import Link from 'next/link'
import { Home, ShoppingBag, Phone, LogOut, LogIn, Cpu, CircuitBoard, Wrench, Printer } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenuButton,
    useSidebar,
} from '@/components/ui/sidebar'
import { logout } from '@/lib/auth/actions'
import PrimaryLinkButton from '@/components/atoms/PrimaryLinkButton'
import { useRouter } from 'next/navigation'
import { PHONE_NUMBER } from '@/lib/client-constants'

export default function LeftSidebar({ user }: { user: any }) {
    const router = useRouter()
    const { toggleSidebar } = useSidebar()

    const handleLogout = async () => {
        await logout();
        router.refresh();
        toggleSidebar();
    }

    return (
        <Sidebar className='' side="left">
            <SidebarHeader className="p-4">
                <h2 className="text-lg font-semibold">Kategoriler</h2>
            </SidebarHeader>
            <SidebarContent className='p-4'>
                <SidebarMenuButton size="lg" asChild>
                    <Link onClick={() => toggleSidebar()} href="/" className="flex items-center space-x-2">
                        <Home className="h-5 w-5" />
                        <span className='font-medium'>Ana Sayfa</span>
                    </Link>
                </SidebarMenuButton>
                <SidebarMenuButton size="lg" asChild>
                    <Link onClick={() => toggleSidebar()} href="/magaza/elektronik-komponentler" className="flex items-center space-x-2">
                        <Cpu className="h-5 w-5" />
                        <span className='font-medium'>Elektronik Komponentler</span>
                    </Link>
                </SidebarMenuButton>
                <SidebarMenuButton size="lg" asChild>
                    <Link onClick={() => toggleSidebar()} href="/magaza/mini-robotlar" className="flex items-center space-x-2">
                        <CircuitBoard className="h-5 w-5" />
                        <span className='font-medium'>Mini Robotlar</span>
                    </Link>
                </SidebarMenuButton>
                <SidebarMenuButton size="lg" asChild>
                    <Link onClick={() => toggleSidebar()} href="/magaza/hazir-kartlar" className="flex items-center space-x-2">
                        <Wrench className="h-5 w-5" />
                        <span className='font-medium'>Hazır Kartlar</span>
                    </Link>
                </SidebarMenuButton>
                <SidebarMenuButton size="lg" asChild>
                    <Link onClick={() => toggleSidebar()} href="/magaza/3d-baski-hobi" className="flex items-center space-x-2">
                        <Printer className="h-5 w-5" />
                        <span className='font-medium'>3D Baskı & Hobi</span>
                    </Link>
                </SidebarMenuButton>
                <SidebarMenuButton size="lg" asChild>
                    <Link onClick={() => toggleSidebar()} href={`https://wa.me/${PHONE_NUMBER}`} className="flex items-center space-x-2">
                        <Phone className="h-5 w-5" />
                        <span className='font-medium'>İletişim</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarContent>
            <SidebarFooter className="p-4">
                {user ? (
                    <>
                        <SidebarMenuButton size="lg" asChild>
                            <Link onClick={() => toggleSidebar()} href="/account" className="flex items-center space-x-2">
                                <span className='font-medium'>Hesabım</span>
                            </Link>
                        </SidebarMenuButton>
                        <Button variant="ghost" onClick={handleLogout} className="flex items-center space-x-2 w-full justify-start p-3">
                            <LogOut className="h-5 w-5" />
                            <span className='font-medium'>Çıkış Yap</span>
                        </Button>
                    </>
                ) : (
                    <SidebarMenuButton size="lg" asChild>
                        <Link onClick={() => toggleSidebar()} href="/login" className="flex items-center space-x-2">
                            <LogIn className="h-5 w-5" />
                            <span className='font-medium'>Giriş Yap</span>
                        </Link>
                    </SidebarMenuButton>
                )}
            </SidebarFooter>
        </Sidebar>
    )
}