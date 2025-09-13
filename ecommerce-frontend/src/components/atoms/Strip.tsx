import { cn } from "@/lib/shared/utils"

interface StripProps {
    children?: React.ReactNode;
    className?: string;
}

const Strip: React.FC<StripProps> = ({ children, className }) => {
    return (
        <div className={cn("flex flex-col items-center w-full bg-white-color", className)}>
            {children}
        </div>
    )
}

export default Strip