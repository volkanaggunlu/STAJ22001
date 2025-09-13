import { Product } from "@/lib/types/Product";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export default function ShowBundledProducts({ bundledProducts }: { bundledProducts: Product[] }) {
  const [isOpen, setIsOpen] = useState(false);

  const truncate = (str: string, num: number) => {
    if (str.length <= num) return str;
    return str.slice(0, num) + "...";
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          className="w-5 h-5 p-0 ml-2 mb-1"
          aria-label="View bundled products"
        >
          <ChevronDown className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-48 p-0">
        <ul className="py-2">
          {bundledProducts.map((product) => (
            <li
              key={product.name}
              className="px-4 py-2 text-sm hover:bg-muted/50 cursor-default"
              title={product.name}
            >
              {product.name ? truncate(product.name, 20) : "Birşeyler Yanlış. Ürün adı bulunamadı."}
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
}