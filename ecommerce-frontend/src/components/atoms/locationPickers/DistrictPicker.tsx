"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { fetchTowns } from "@/basitkargo/location"
import Loading from "../Loading"

interface District {
  id: number
  name: string
}

interface DistrictPickerProps {
  selectedCityId: string
  selectedDistrict: string
  onDistrictChange: (district: string) => void
}

export default function DistrictPicker({ selectedCityId, selectedDistrict, onDistrictChange }: DistrictPickerProps) {
  const [open, setOpen] = React.useState(false)
  const [districts, setDistricts] = React.useState<District[]>([])
  const [loading, setLoading] = React.useState(false)

  React.useEffect(() => {
    const loadDistricts = async () => {
      if (!selectedCityId) {
        setDistricts([])
        return
      }

      try {
        setLoading(true)
        const districtsData = await fetchTowns(Number.parseInt(selectedCityId))
        setDistricts(districtsData)
      } catch (error) {
        console.error("Failed to load districts:", error)
        setDistricts([])
      } finally {
        setLoading(false)
      }
    }

    loadDistricts()
    onDistrictChange("")
  }, [selectedCityId, onDistrictChange]) // Added onDistrictChange to dependencies

  const selectedDistrictName = React.useMemo(() => {
    const district = districts.find((d) => d.name.toString() === selectedDistrict)
    return district?.name
  }, [districts, selectedDistrict])

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
          disabled={!selectedCityId}
        >
          {selectedDistrictName || "İlçe seçiniz..."}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0">
        <Command>
          <CommandInput placeholder="İlçe ara..." className="h-9" />
          <CommandList>
            {!loading && <CommandEmpty>İlçe bulunamadı.</CommandEmpty>}
            {loading && <Loading className="h-max w-full py-4" spinClassName="h-16 w-16" />}
            <CommandGroup className="max-h-[300px] overflow-y-auto">
              {districts.map((district) => (
                <CommandItem
                  key={district.id}
                  value={district.name}
                  onSelect={() => {
                    onDistrictChange(district.name.toString())
                    setOpen(false)
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      selectedDistrict === district.name.toString() ? "opacity-100" : "opacity-0",
                    )}
                  />
                  {district.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

