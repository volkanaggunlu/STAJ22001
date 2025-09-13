import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

const cities = [
    { value: "seciniz", label: "Seçiniz" },
    { value: "adana", label: "Adana" },
    { value: "adiyaman", label: "Adıyaman" },
    { value: "afyonkarahisar", label: "Afyonkarahisar" },
    { value: "agri", label: "Ağrı" },
    { value: "aksaray", label: "Aksaray" },
    { value: "amasya", label: "Amasya" },
    { value: "ankara", label: "Ankara" },
    { value: "antalya", label: "Antalya" },
    { value: "ardahan", label: "Ardahan" },
    { value: "artvin", label: "Artvin" },
    { value: "aydin", label: "Aydın" },
    { value: "balikesir", label: "Balıkesir" },
    { value: "bartin", label: "Bartın" },
    { value: "batman", label: "Batman" },
    { value: "bayburt", label: "Bayburt" },
    { value: "bilecik", label: "Bilecik" },
    { value: "bingol", label: "Bingöl" },
    { value: "bitlis", label: "Bitlis" },
    { value: "bolu", label: "Bolu" },
    { value: "burdur", label: "Burdur" },
    { value: "bursa", label: "Bursa" },
    { value: "canakkale", label: "Çanakkale" },
    { value: "cankiri", label: "Çankırı" },
    { value: "corum", label: "Çorum" },
    { value: "denizli", label: "Denizli" },
    { value: "diyarbakir", label: "Diyarbakır" },
    { value: "duzce", label: "Düzce" },
    { value: "edirne", label: "Edirne" },
    { value: "elazig", label: "Elazığ" },
    { value: "erzincan", label: "Erzincan" },
    { value: "erzurum", label: "Erzurum" },
    { value: "eskisehir", label: "Eskişehir" },
    { value: "gaziantep", label: "Gaziantep" },
    { value: "giresun", label: "Giresun" },
    { value: "gumushane", label: "Gümüşhane" },
    { value: "hakkari", label: "Hakkâri" },
    { value: "hatay", label: "Hatay" },
    { value: "igdir", label: "Iğdır" },
    { value: "isparta", label: "Isparta" },
    { value: "istanbul", label: "İstanbul" },
    { value: "izmir", label: "İzmir" },
    { value: "kahramanmaras", label: "Kahramanmaraş" },
    { value: "karabuk", label: "Karabük" },
    { value: "karaman", label: "Karaman" },
    { value: "kars", label: "Kars" },
    { value: "kastamonu", label: "Kastamonu" },
    { value: "kayseri", label: "Kayseri" },
    { value: "kirikkale", label: "Kırıkkale" },
    { value: "kirklareli", label: "Kırklareli" },
    { value: "kirsehir", label: "Kırşehir" },
    { value: "kilis", label: "Kilis" },
    { value: "kocaeli", label: "Kocaeli" },
    { value: "konya", label: "Konya" },
    { value: "kutahya", label: "Kütahya" },
    { value: "malatya", label: "Malatya" },
    { value: "manisa", label: "Manisa" },
    { value: "mardin", label: "Mardin" },
    { value: "mersin", label: "Mersin" },
    { value: "mugla", label: "Muğla" },
    { value: "mus", label: "Muş" },
    { value: "nevsehir", label: "Nevşehir" },
    { value: "nigde", label: "Niğde" },
    { value: "ordu", label: "Ordu" },
    { value: "osmaniye", label: "Osmaniye" },
    { value: "rize", label: "Rize" },
    { value: "sakarya", label: "Sakarya" },
    { value: "samsun", label: "Samsun" },
    { value: "siirt", label: "Siirt" },
    { value: "sinop", label: "Sinop" },
    { value: "sivas", label: "Sivas" },
    { value: "sanliurfa", label: "Şanlıurfa" },
    { value: "sirnak", label: "Şırnak" },
    { value: "tekirdag", label: "Tekirdağ" },
    { value: "tokat", label: "Tokat" },
    { value: "trabzon", label: "Trabzon" },
    { value: "tunceli", label: "Tunceli" },
    { value: "usak", label: "Uşak" },
    { value: "van", label: "Van" },
    { value: "yalova", label: "Yalova" },
    { value: "yozgat", label: "Yozgat" },
    { value: "zonguldak", label: "Zonguldak" }
];

interface CityPickerDropdownProps {
    // htmlFor="city" name="city" id="city" placeholder="Select a city" errors={deliveryState.errors?.city}
    defaultValue?: string;
    htmlFor?: string;
    name?: string;
    id?: string;
    placeholder?: string;
    errors?: string[];
}

const defaultProps: CityPickerDropdownProps = {
    defaultValue: "seciniz",
    htmlFor: "city",
    name: "city",
    id: "city",
    placeholder: "",
    errors: [""],
};

export default function CityPickerDropdown({
    defaultValue = defaultProps.defaultValue,
    htmlFor = defaultProps.htmlFor,
    name = defaultProps.name,
    id = defaultProps.id,
    placeholder = defaultProps.placeholder,
    errors = defaultProps.errors
}: CityPickerDropdownProps) {
    return (
        <div>
            <Label htmlFor={htmlFor}>Şehir*</Label>
            <Select name={name} defaultValue={defaultValue}>
                <SelectTrigger id={id}>
                    <SelectValue placeholder={placeholder}/>
                </SelectTrigger>
                <SelectContent>
                    {cities.map((city) => (
                        <SelectItem key={city.value} value={city.value} className="py-4">
                            {city.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            {errors && (
                <p className="text-red-500 text-sm mt-1">{errors}</p>
            )}
        </div>
    );
}