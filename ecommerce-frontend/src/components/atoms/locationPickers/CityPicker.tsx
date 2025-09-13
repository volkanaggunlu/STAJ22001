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
import { fetchCities } from "@/basitkargo/location"
import Loading from "../Loading"

interface City {
    id: number
    name: string
}

interface CityPickerProps {
    selectedCity: string
    onCityChange: (city: string, cityId: string) => void
    setSelectedCityId: (cityId: string) => void
}

export default function CityPicker({ selectedCity, onCityChange, setSelectedCityId }: CityPickerProps) {
    const [open, setOpen] = React.useState(false)
    const [cities, setCities] = React.useState<City[]>([])
    const [loading, setLoading] = React.useState(false)

    React.useEffect(() => {
        const loadCities = async () => {
            try {
                setLoading(true)
                // const citiesData = await fetchCities()
                const citiesData = [
                    {
                        "id": 1,
                        "name": "Adana"
                    },
                    {
                        "id": 2,
                        "name": "Adıyaman"
                    },
                    {
                        "id": 3,
                        "name": "Afyonkarahisar"
                    },
                    {
                        "id": 4,
                        "name": "Ağrı"
                    },
                    {
                        "id": 5,
                        "name": "Amasya"
                    },
                    {
                        "id": 6,
                        "name": "Ankara"
                    },
                    {
                        "id": 7,
                        "name": "Antalya"
                    },
                    {
                        "id": 8,
                        "name": "Artvin"
                    },
                    {
                        "id": 9,
                        "name": "Aydın"
                    },
                    {
                        "id": 10,
                        "name": "Balıkesir"
                    },
                    {
                        "id": 11,
                        "name": "Bilecik"
                    },
                    {
                        "id": 12,
                        "name": "Bingöl"
                    },
                    {
                        "id": 13,
                        "name": "Bitlis"
                    },
                    {
                        "id": 14,
                        "name": "Bolu"
                    },
                    {
                        "id": 15,
                        "name": "Burdur"
                    },
                    {
                        "id": 16,
                        "name": "Bursa"
                    },
                    {
                        "id": 17,
                        "name": "Çanakkale"
                    },
                    {
                        "id": 18,
                        "name": "Çankırı"
                    },
                    {
                        "id": 19,
                        "name": "Çorum"
                    },
                    {
                        "id": 20,
                        "name": "Denizli"
                    },
                    {
                        "id": 21,
                        "name": "Diyarbakır"
                    },
                    {
                        "id": 22,
                        "name": "Edirne"
                    },
                    {
                        "id": 23,
                        "name": "Elazığ"
                    },
                    {
                        "id": 24,
                        "name": "Erzincan"
                    },
                    {
                        "id": 25,
                        "name": "Erzurum"
                    },
                    {
                        "id": 26,
                        "name": "Eskişehir"
                    },
                    {
                        "id": 27,
                        "name": "Gaziantep"
                    },
                    {
                        "id": 28,
                        "name": "Giresun"
                    },
                    {
                        "id": 29,
                        "name": "Gümüşhane"
                    },
                    {
                        "id": 30,
                        "name": "Hakkari"
                    },
                    {
                        "id": 31,
                        "name": "Hatay"
                    },
                    {
                        "id": 32,
                        "name": "Isparta"
                    },
                    {
                        "id": 33,
                        "name": "Mersin"
                    },
                    {
                        "id": 34,
                        "name": "İstanbul"
                    },
                    {
                        "id": 35,
                        "name": "İzmir"
                    },
                    {
                        "id": 36,
                        "name": "Kars"
                    },
                    {
                        "id": 37,
                        "name": "Kastamonu"
                    },
                    {
                        "id": 38,
                        "name": "Kayseri"
                    },
                    {
                        "id": 39,
                        "name": "Kırklareli"
                    },
                    {
                        "id": 40,
                        "name": "Kırşehir"
                    },
                    {
                        "id": 41,
                        "name": "Kocaeli"
                    },
                    {
                        "id": 42,
                        "name": "Konya"
                    },
                    {
                        "id": 43,
                        "name": "Kütahya"
                    },
                    {
                        "id": 44,
                        "name": "Malatya"
                    },
                    {
                        "id": 45,
                        "name": "Manisa"
                    },
                    {
                        "id": 46,
                        "name": "Kahramanmaraş"
                    },
                    {
                        "id": 47,
                        "name": "Mardin"
                    },
                    {
                        "id": 48,
                        "name": "Muğla"
                    },
                    {
                        "id": 49,
                        "name": "Muş"
                    },
                    {
                        "id": 50,
                        "name": "Nevşehir"
                    },
                    {
                        "id": 51,
                        "name": "Niğde"
                    },
                    {
                        "id": 52,
                        "name": "Ordu"
                    },
                    {
                        "id": 53,
                        "name": "Rize"
                    },
                    {
                        "id": 54,
                        "name": "Sakarya"
                    },
                    {
                        "id": 55,
                        "name": "Samsun"
                    },
                    {
                        "id": 56,
                        "name": "Siirt"
                    },
                    {
                        "id": 57,
                        "name": "Sinop"
                    },
                    {
                        "id": 58,
                        "name": "Sivas"
                    },
                    {
                        "id": 59,
                        "name": "Tekirdağ"
                    },
                    {
                        "id": 60,
                        "name": "Tokat"
                    },
                    {
                        "id": 61,
                        "name": "Trabzon"
                    },
                    {
                        "id": 62,
                        "name": "Tunceli"
                    },
                    {
                        "id": 63,
                        "name": "Şanlıurfa"
                    },
                    {
                        "id": 64,
                        "name": "Uşak"
                    },
                    {
                        "id": 65,
                        "name": "Van"
                    },
                    {
                        "id": 66,
                        "name": "Yozgat"
                    },
                    {
                        "id": 67,
                        "name": "Zonguldak"
                    },
                    {
                        "id": 68,
                        "name": "Aksaray"
                    },
                    {
                        "id": 69,
                        "name": "Bayburt"
                    },
                    {
                        "id": 70,
                        "name": "Karaman"
                    },
                    {
                        "id": 71,
                        "name": "Kırıkkale"
                    },
                    {
                        "id": 72,
                        "name": "Batman"
                    },
                    {
                        "id": 73,
                        "name": "Şırnak"
                    },
                    {
                        "id": 74,
                        "name": "Bartın"
                    },
                    {
                        "id": 75,
                        "name": "Ardahan"
                    },
                    {
                        "id": 76,
                        "name": "Iğdır"
                    },
                    {
                        "id": 77,
                        "name": "Yalova"
                    },
                    {
                        "id": 78,
                        "name": "Karabük"
                    },
                    {
                        "id": 79,
                        "name": "Kilis"
                    },
                    {
                        "id": 80,
                        "name": "Osmaniye"
                    },
                    {
                        "id": 81,
                        "name": "Düzce"
                    }
                ]
                setCities(citiesData)
            } catch (error) {
                setCities([
                    {
                        "id": 1,
                        "name": "Adana"
                    },
                    {
                        "id": 2,
                        "name": "Adıyaman"
                    },
                    {
                        "id": 3,
                        "name": "Afyonkarahisar"
                    },
                    {
                        "id": 4,
                        "name": "Ağrı"
                    },
                    {
                        "id": 5,
                        "name": "Amasya"
                    },
                    {
                        "id": 6,
                        "name": "Ankara"
                    },
                    {
                        "id": 7,
                        "name": "Antalya"
                    },
                    {
                        "id": 8,
                        "name": "Artvin"
                    },
                    {
                        "id": 9,
                        "name": "Aydın"
                    },
                    {
                        "id": 10,
                        "name": "Balıkesir"
                    },
                    {
                        "id": 11,
                        "name": "Bilecik"
                    },
                    {
                        "id": 12,
                        "name": "Bingöl"
                    },
                    {
                        "id": 13,
                        "name": "Bitlis"
                    },
                    {
                        "id": 14,
                        "name": "Bolu"
                    },
                    {
                        "id": 15,
                        "name": "Burdur"
                    },
                    {
                        "id": 16,
                        "name": "Bursa"
                    },
                    {
                        "id": 17,
                        "name": "Çanakkale"
                    },
                    {
                        "id": 18,
                        "name": "Çankırı"
                    },
                    {
                        "id": 19,
                        "name": "Çorum"
                    },
                    {
                        "id": 20,
                        "name": "Denizli"
                    },
                    {
                        "id": 21,
                        "name": "Diyarbakır"
                    },
                    {
                        "id": 22,
                        "name": "Edirne"
                    },
                    {
                        "id": 23,
                        "name": "Elazığ"
                    },
                    {
                        "id": 24,
                        "name": "Erzincan"
                    },
                    {
                        "id": 25,
                        "name": "Erzurum"
                    },
                    {
                        "id": 26,
                        "name": "Eskişehir"
                    },
                    {
                        "id": 27,
                        "name": "Gaziantep"
                    },
                    {
                        "id": 28,
                        "name": "Giresun"
                    },
                    {
                        "id": 29,
                        "name": "Gümüşhane"
                    },
                    {
                        "id": 30,
                        "name": "Hakkari"
                    },
                    {
                        "id": 31,
                        "name": "Hatay"
                    },
                    {
                        "id": 32,
                        "name": "Isparta"
                    },
                    {
                        "id": 33,
                        "name": "Mersin"
                    },
                    {
                        "id": 34,
                        "name": "İstanbul"
                    },
                    {
                        "id": 35,
                        "name": "İzmir"
                    },
                    {
                        "id": 36,
                        "name": "Kars"
                    },
                    {
                        "id": 37,
                        "name": "Kastamonu"
                    },
                    {
                        "id": 38,
                        "name": "Kayseri"
                    },
                    {
                        "id": 39,
                        "name": "Kırklareli"
                    },
                    {
                        "id": 40,
                        "name": "Kırşehir"
                    },
                    {
                        "id": 41,
                        "name": "Kocaeli"
                    },
                    {
                        "id": 42,
                        "name": "Konya"
                    },
                    {
                        "id": 43,
                        "name": "Kütahya"
                    },
                    {
                        "id": 44,
                        "name": "Malatya"
                    },
                    {
                        "id": 45,
                        "name": "Manisa"
                    },
                    {
                        "id": 46,
                        "name": "Kahramanmaraş"
                    },
                    {
                        "id": 47,
                        "name": "Mardin"
                    },
                    {
                        "id": 48,
                        "name": "Muğla"
                    },
                    {
                        "id": 49,
                        "name": "Muş"
                    },
                    {
                        "id": 50,
                        "name": "Nevşehir"
                    },
                    {
                        "id": 51,
                        "name": "Niğde"
                    },
                    {
                        "id": 52,
                        "name": "Ordu"
                    },
                    {
                        "id": 53,
                        "name": "Rize"
                    },
                    {
                        "id": 54,
                        "name": "Sakarya"
                    },
                    {
                        "id": 55,
                        "name": "Samsun"
                    },
                    {
                        "id": 56,
                        "name": "Siirt"
                    },
                    {
                        "id": 57,
                        "name": "Sinop"
                    },
                    {
                        "id": 58,
                        "name": "Sivas"
                    },
                    {
                        "id": 59,
                        "name": "Tekirdağ"
                    },
                    {
                        "id": 60,
                        "name": "Tokat"
                    },
                    {
                        "id": 61,
                        "name": "Trabzon"
                    },
                    {
                        "id": 62,
                        "name": "Tunceli"
                    },
                    {
                        "id": 63,
                        "name": "Şanlıurfa"
                    },
                    {
                        "id": 64,
                        "name": "Uşak"
                    },
                    {
                        "id": 65,
                        "name": "Van"
                    },
                    {
                        "id": 66,
                        "name": "Yozgat"
                    },
                    {
                        "id": 67,
                        "name": "Zonguldak"
                    },
                    {
                        "id": 68,
                        "name": "Aksaray"
                    },
                    {
                        "id": 69,
                        "name": "Bayburt"
                    },
                    {
                        "id": 70,
                        "name": "Karaman"
                    },
                    {
                        "id": 71,
                        "name": "Kırıkkale"
                    },
                    {
                        "id": 72,
                        "name": "Batman"
                    },
                    {
                        "id": 73,
                        "name": "Şırnak"
                    },
                    {
                        "id": 74,
                        "name": "Bartın"
                    },
                    {
                        "id": 75,
                        "name": "Ardahan"
                    },
                    {
                        "id": 76,
                        "name": "Iğdır"
                    },
                    {
                        "id": 77,
                        "name": "Yalova"
                    },
                    {
                        "id": 78,
                        "name": "Karabük"
                    },
                    {
                        "id": 79,
                        "name": "Kilis"
                    },
                    {
                        "id": 80,
                        "name": "Osmaniye"
                    },
                    {
                        "id": 81,
                        "name": "Düzce"
                    }
                ])
                console.error("Failed to load cities:", error)
            } finally {
                setLoading(false)
            }
        }

        loadCities()
    }, [])

    React.useEffect(() => {
        const cityId = cities.find(city => city.name === selectedCity)?.id.toString()
        if (cityId) {
            setSelectedCityId(cityId)
        }
    }, [selectedCity])

    const selectedCityName = React.useMemo(() => {
        const city = cities.find((c) => c.name.toString() === selectedCity)
        return city?.name
    }, [cities, selectedCity])

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button variant="outline" role="combobox" aria-expanded={open} className="w-full justify-between">
                    {selectedCityName || "Şehir seçiniz..."}
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-full p-0">
                <Command>
                    <CommandInput placeholder="Şehir ara..." className="h-9" />
                    <CommandList>
                        {!loading && <CommandEmpty>Şehir bulunamadı.</CommandEmpty>}
                        {loading && <Loading className="h-max w-full py-4" spinClassName="h-16 w-16" />}
                        <CommandGroup className="max-h-[300px] overflow-y-auto">
                            {cities.map((city) => (
                                <CommandItem
                                    key={city.id}
                                    value={city.name}
                                    onSelect={() => {
                                        onCityChange(city.name, city.id.toString())
                                        setOpen(false)
                                    }}
                                >
                                    <Check
                                        className={cn("mr-2 h-4 w-4", selectedCity === city.name.toString() ? "opacity-100" : "opacity-0")}
                                    />
                                    {city.name}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    )
}

