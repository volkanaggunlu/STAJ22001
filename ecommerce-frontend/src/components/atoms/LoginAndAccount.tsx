import React from 'react';
import Link from "next/link";
import { UserIcon } from "@/assets/icons";
import { getUserSession } from '@/lib/auth/session';
import { User } from 'lucide-react';

const LoginAndAccount: React.FC = async () => {

    const user = await getUserSession();

    return (
        <Link href={user ? "/account" : "/login"} className="">
            <User size={32} color='black' />
        </Link>
    );

};

export default LoginAndAccount;