const PENGISU_TRENDYOL_URL = "https://www.trendyol.com/self/pengisu-amigurumi-kiti-yeni-baslayanlar-icin-uygun-penguen-amigurumi-seti-tum-malzemeleri-ile-p-821576531?boutiqueId=61&merchantId=947488"
const TURSUHAN_VE_TURSUNAZ_TRENDYOL_URL = "https://www.trendyol.com/self/tursuhan-tursunaz-amigurumi-kiti-yeni-baslayanlar-icin-uygun-tursu-orgu-seti-p-847770512?boutiqueId=61&merchantId=947488"
const ASKILOP_TRENDYOL_URL = "https://www.trendyol.com/self/askilop-amigurumi-kiti-yeni-baslayanlar-icin-uygun-kalp-amigurumi-seti-tum-malzemeleri-ile-p-847770667/yorumlar?boutiqueId=61&merchantId=947488"
const UZAYLI_CORC_TRENDYOL_URL = "https://www.trendyol.com/self/uzayli-corc-amigurumi-seti-yeni-baslayanlar-icin-amigurumi-kiti-tum-malzemeleri-icerir-p-821576458?boutiqueId=61&merchantId=947488&filterOverPriceListings=false&sav=true"
const AHTAPOT_AYHAN_TRENDYOL_URL = "https://www.trendyol.com/self/ahtapot-ayhan-amigurumi-kiti-p-821576472?boutiqueId=61&merchantId=947488&filterOverPriceListings=false&sav=true"
const DENIZOR_TRENDYOL_URL = "https://www.trendyol.com/self/denizor-amigurumi-kiti-yeni-baslayanlar-icin-uygun-dinazor-amigurumi-seti-tum-malzemeleri-ile-p-847767780?boutiqueId=61&merchantId=947488&filterOverPriceListings=false&sav=true"
const GITGITCAN_TRENDYOL_URL = "https://www.trendyol.com/self/gitgitcan-amigurumi-seti-tavuk-amigurumi-kiti-yeni-baslayanlar-icin-uygun-p-821576761?boutiqueId=61&merchantId=947488&filterOverPriceListings=false&sav=true"
const FILUZE_TRENDYOL_URL = "https://www.trendyol.com/self/filuze-amigurumi-kiti-yeni-baslayanlar-icin-uygun-fil-amigurumi-seti-tum-malzemeleri-ile-p-847770397?boutiqueId=61&merchantId=947488&filterOverPriceListings=false&sav=true"
const AYIBERK_TRENDYOL_URL = "https://www.trendyol.com/self/ayiberk-amigurumi-kiti-yeni-baslayanlar-icin-uygun-ayi-amigurumi-seti-tum-malzemeleri-ile-p-847767352?boutiqueId=61&merchantId=947488&filterOverPriceListings=false&sav=true"
const UZAYLI_CORCINA_TRENDYOL_URL = "https://www.trendyol.com/self/uzayli-corcina-amigurumi-kiti-yeni-baslayanlar-icin-uygun-uzayli-amigurumi-seti-tum-malzemeleri-ile-p-847771020?boutiqueId=61&merchantId=947488&filterOverPriceListings=false&sav=true"
const PORTLEK_TAVSAN_TRENDYOL_URL = "https://www.trendyol.com/self/portlek-tavsan-amigurumi-seti-amigurumi-kiti-orgu-kiti-yeni-baslayanlara-uygun-baslangic-seti-p-821576756?boutiqueId=61&merchantId=947488&filterOverPriceListings=false&sav=true"
const SANS_MELEGI_TRENDYOL_URL = "https://www.trendyol.com/self/sans-melegi-amigurumi-ogrenme-seti-yeni-baslayanlara-uygun-adim-adim-videolu-orgu-ogrenme-seti-p-893313645?boutiqueId=61&merchantId=947488&filterOverPriceListings=false&sav=true"
const SARI_BELA_TRENDYOL_URL = "https://www.trendyol.com/self/sari-bela-amigurumi-ogrenme-seti-adim-adim-videolu-orgu-ogrenme-seti-hediyelik-orgu-ogrenme-seti-p-893313669?boutiqueId=61&merchantId=947488&filterOverPriceListings=false&sav=true"
const FIRFIR_LUSIFIR_TRENDYOL_URL = "https://www.trendyol.com/self/firfir-lusifir-amigurumi-ogrenme-seti-adim-adim-videolu-yeni-baslayanlara-uygun-orgu-ogrenme-seti-p-893313730?boutiqueId=61&merchantId=947488&filterOverPriceListings=false&sav=true"
const KOPKE_TACI_TRENDYOL_URL = "https://www.trendyol.com/self/taci-amigurumi-ogrenme-seti-adim-adim-video-talimatli-yeni-baslayanlara-uygun-orgu-ogrenme-seti-p-893313667?boutiqueId=61&merchantId=947488&filterOverPriceListings=false&sav=true"
const GARIP_SEY_TRENDYOL_URL = "https://www.trendyol.com/self/garip-sey-orgu-ogrenme-seti-yeni-baslayanlara-uygun-video-anlatimli-amigurumi-kiti-orgu-kiti-p-905743962?boutiqueId=61&merchantId=947488"

const slugToTrendyolUrl = (slug: string) => {
    if (slug === 'pengisu') {
        return PENGISU_TRENDYOL_URL;
    } if (slug === 'tursuhan-ve-tursunaz') {
        return TURSUHAN_VE_TURSUNAZ_TRENDYOL_URL;
    } if (slug === 'askilop') {
        return ASKILOP_TRENDYOL_URL;
    } if (slug === 'uzayli-corc') {
        return UZAYLI_CORC_TRENDYOL_URL;
    } if (slug === 'ahtapot-ayhan') {
        return AHTAPOT_AYHAN_TRENDYOL_URL;
    } if (slug === 'denizor') {
        return DENIZOR_TRENDYOL_URL;
    } if (slug === 'gitgitcan') {
        return GITGITCAN_TRENDYOL_URL;
    } if (slug === 'filuze') {
        return FILUZE_TRENDYOL_URL;
    } if (slug === 'ayiberk') {
        return AYIBERK_TRENDYOL_URL;
    } if (slug === 'uzayli-corcina') {
        return UZAYLI_CORCINA_TRENDYOL_URL;
    } if (slug === 'portlek-tavsan') {
        return PORTLEK_TAVSAN_TRENDYOL_URL;
    } if (slug === 'sans-melegi-orgu-ogrenme-seti') {
        return SANS_MELEGI_TRENDYOL_URL;
    } if (slug === 'sari-bela-orgu-ogrenme-seti') {
        return SARI_BELA_TRENDYOL_URL;
    } if (slug === 'firfir-lusifir-orgu-ogrenme-seti') {
        return FIRFIR_LUSIFIR_TRENDYOL_URL;
    } if (slug === 'kopke-taci-orgu-ogrenme-seti') {
        return KOPKE_TACI_TRENDYOL_URL;
    } if (slug === 'garip-sey-orgu-ogrenme-seti') {
        return GARIP_SEY_TRENDYOL_URL;
    }
    return ''
}


export {
    slugToTrendyolUrl,
};