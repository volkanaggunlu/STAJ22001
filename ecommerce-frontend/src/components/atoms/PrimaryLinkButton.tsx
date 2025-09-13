import Link from 'next/link';
import React, { ReactNode } from 'react';
import { Button } from '../ui/button';
import { ExternalLink } from 'lucide-react';
import { cn } from '@/lib/shared/utils';

type PrimaryLinkButtonProps = {
    children: ReactNode;
    className?: string;
    href: string;
    variant?: "link" | "outline" | "ghost" | "secondary" | "default" | "destructive" | null;
    newTab?: boolean;
    disabled?: boolean;
    onClick?: () => void;
};

const PrimaryLinkButton: React.FC<PrimaryLinkButtonProps> = ({ children, className = "", href, variant = "outline", newTab = true, disabled = false, onClick }) => {
    return (
        !disabled ?
            <Link onClick={onClick} href={href} className="flex flex-row" target={newTab ? "_blank" : "_self"} rel={newTab ? "noopener noreferrer" : undefined}>
                <Button disabled={disabled} className={cn("w-full", className)} variant={variant}>
                    {newTab && <ExternalLink className="w-4 h-4 mr-2" />}
                    {children}
                </Button>
            </Link> :
            <Button disabled={disabled} className={cn("w-full", className)} variant={variant}>
                {newTab && <ExternalLink className="w-4 h-4 mr-2" />}
                {children}
            </Button>
    );
}

export default PrimaryLinkButton;