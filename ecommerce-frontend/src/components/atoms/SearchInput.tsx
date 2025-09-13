import { Input } from "@/components/ui/input"
import { cn } from "@/lib/shared/utils"
import { Search } from "lucide-react"

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  className?: string
}

const SearchInput: React.FC<SearchInputProps> = ({ value, onChange, className }) => {
  return (
    <div className={cn("relative mb-4", className)}>
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
      <Input
        type="text"
        placeholder="Müşteri ismi ya da sipariş numarası arayın"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-10 w-full"
      />
    </div>
  )
}

export default SearchInput