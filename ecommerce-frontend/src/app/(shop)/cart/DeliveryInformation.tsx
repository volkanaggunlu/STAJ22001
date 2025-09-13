import React, { useRef, useState } from 'react';
import CityPickerDropdown from "@/components/atoms/CityPickerDropdown";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectItem, SelectTrigger, SelectValue, SelectContent } from "@/components/ui/select";
import { FormProps } from "./definitions";
import CityPicker from '@/components/atoms/locationPickers/CityPicker';
import DistrictPicker from '@/components/atoms/locationPickers/DistrictPicker';

export default function DeliveryInformationForm({ state, action, onPrevious }: FormProps) {
    const formRef = useRef<HTMLFormElement>(null);
    const [selectedCityId, setSelectedCityId] = useState<string>("")
    const [selectedCity, setSelectedCity] = useState<string>("")
    const [selectedDistrict, setSelectedDistrict] = useState<string>("")

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        action(formData);
    };

    const onPrev = () => {
        if (formRef.current) {
            const formData = new FormData(formRef.current);
            if (onPrevious) {
                onPrevious(formData);
            }
        }
    };

    return (
        <form id="form" onSubmit={onSubmit} ref={formRef}>
            <div className="space-y-4">
                <div>
                    <Label htmlFor="country">Ülke*</Label>
                    <Select name="country" defaultValue="tr">
                        <SelectTrigger id="country" disabled>
                            <SelectValue placeholder="Bir ülke seçiniz." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="tr">Türkiye</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div>
                    <Label htmlFor="address">Adres*</Label>
                    <Input
                        id="address"
                        name="address"
                        defaultValue={state.address}
                    />
                    {state.errors?.address && (
                        <p className="text-red-500 text-sm mt-1">{state.errors.address}</p>
                    )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* <CityPickerDropdown defaultValue={state.city} htmlFor="city" name="city" id="city" errors={state.errors?.city} /> */}
                    <div>
                        <Label htmlFor="city">Şehir*</Label>
                        <CityPicker
                            selectedCity={selectedCity}
                            onCityChange={(city) => {
                                setSelectedCity(city)
                            }}
                            setSelectedCityId={setSelectedCityId}
                        />
                        <input type="hidden" name="city" value={selectedCity} />
                        {state.errors?.city && <p className="text-red-500 text-sm mt-1">{state.errors.city}</p>}
                    </div>
                    <div>
                        <Label htmlFor="district">İlçe*</Label>
                        <DistrictPicker
                            selectedCityId={selectedCityId}
                            selectedDistrict={selectedDistrict}
                            onDistrictChange={setSelectedDistrict}
                        />
                        <input type="hidden" name="district" value={selectedDistrict} />
                        {state.errors?.district && <p className="text-red-500 text-sm mt-1">{state.errors.district}</p>}
                    </div>
                </div>
                <div>
                    <Label htmlFor="zipCode">Posta Kodu</Label>
                    <Input
                        id="zipCode"
                        name="zipCode"
                        defaultValue={state.zipCode}
                    />
                    {state.errors?.zipCode && (
                        <p className="text-red-500 text-sm mt-1">{state.errors.zipCode}</p>
                    )}
                </div>
            </div>
            <div className="flex justify-between gap-8">
                <Button type="button" className="mt-4" onClick={onPrev}>Önceki</Button>
                <Button type="submit" className="mt-4 flex-grow">Devam</Button>
            </div>
        </form>
    );
}