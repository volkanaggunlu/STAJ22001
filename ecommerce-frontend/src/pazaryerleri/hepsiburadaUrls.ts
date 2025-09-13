const ASKILOP_HB_URL = "https://www.hepsiburada.com/askilop-amigurumi-kiti-yeni-baslayanlar-icin-uygun-kalp-amigurumi-seti-tum-malzemeleri-ile-pm-HBC00006XXMF7"
const GITGITCAN_HB_URL = "https://www.hepsiburada.com/self-gitgitcan-amigurumi-kiti-yeni-baslayanlar-icin-self-orgu-seti-pm-HBC00006FI6S7?magaza=Self%20Yarns"
const AHTAPOT_AYHAN_HB_URL = "https://www.hepsiburada.com/self-ahtapot-ayhan-amigurumi-kiti-yeni-baslayanlar-icin-self-orgu-seti-pm-HBC00006FI95O?magaza=Self%20Yarns"
const FILUZE_HB_URL = "https://www.hepsiburada.com/filuze-amigurumi-kiti-yeni-baslayanlar-icin-uygun-fil-amigurumi-seti-tum-malzemeleri-ile-pm-HBC00006Y1HTI?magaza=Self%20Yarns"
const SARI_BELA_HB_URL = "https://www.hepsiburada.com/sari-bela-amigurumi-ogrenme-seti-adim-adim-video-talimatlariyla-orgu-ogrenme-seti-hediyelik-orgu-ogrenme-seti-pm-HBC00007N8TUI?magaza=Self%20Yarns"
const PORTLEK_TAVSAN_HB_URL = "https://www.hepsiburada.com/self-portlek-tavsan-amigurumi-kiti-yeni-baslayanlar-icin-self-orgu-seti-pm-HBC00006FI397?magaza=Self%20Yarns"
const KOPKE_TACI_HB_URL = "https://www.hepsiburada.com/yeni-baslayanlara-uygun-kopke-taci-amigurumi-ogrenme-seti-adim-adim-video-talimatli-orgu-ogrenme-seti-kopke-taci-pm-HBC00007N8E1I?magaza=Self%20Yarns"
const AYIBERK_HB_URL = "https://www.hepsiburada.com/ayiberk-amigurumi-kiti-yeni-baslayanlar-icin-uygun-ayi-amigurumi-seti-tum-malzemeleri-ile-pm-HBC00006Y1H4D?magaza=Self%20Yarns"
const PENGISU_HB_URL = "https://www.hepsiburada.com/self-pengisu-orgu-kiti-pm-HBC00006FIDCP?magaza=Self%20Yarns"
const UZAYLI_CORCINA_HB_URL = "https://www.hepsiburada.com/uzayli-corcina-amigurumi-kiti-yeni-baslayanlar-icin-uygun-uzayli-amigurumi-seti-tum-malzemeleri-ile-pm-HBC00006Y1HKC?magaza=Self%20Yarns"
const TURSUHAN_VE_TURSUNAZ_HB_URL = "https://www.hepsiburada.com/self-tursuhan-tursunaz-amigurumi-kiti-yeni-baslayanlar-icin-uygun-tursu-orgu-seti-pm-HBC00006XXMV0"
const UZAYLI_CORC_HB_URL = "https://www.hepsiburada.com/self-uzayli-corc-amigurumi-kiti-yeni-baslayanlar-icin-self-orgu-seti-pm-HBC00006FI6S5"
// GARİP ŞEY
// denizor
// sans melegi
// firfir lusifir

const slugToHepsiburadaUrl = (slug: string) => {
    if (slug === 'pengisu') {
        return PENGISU_HB_URL;
    } if (slug === 'tursuhan-ve-tursunaz') {
        return TURSUHAN_VE_TURSUNAZ_HB_URL;
    } if (slug === 'askilop') {
        return ASKILOP_HB_URL;
    } if (slug === 'uzayli-corc') {
        return UZAYLI_CORC_HB_URL;
    } if (slug === 'ahtapot-ayhan') {
        return AHTAPOT_AYHAN_HB_URL;
    // } if (slug === 'denizor') {
    //     return DENIZOR_HB_URL;
    } if (slug === 'gitgitcan') {
        return GITGITCAN_HB_URL;
    } if (slug === 'filuze') {
        return FILUZE_HB_URL;
    } if (slug === 'ayiberk') {
        return AYIBERK_HB_URL;
    } if (slug === 'uzayli-corcina') {
        return UZAYLI_CORCINA_HB_URL;
    } if (slug === 'portlek-tavsan') {
        return PORTLEK_TAVSAN_HB_URL;
    // } if (slug === 'sans-melegi') {
    //     return SANS_MELEGI_HB_URL;
    } if (slug === 'sari-bela') {
        return SARI_BELA_HB_URL;
    // } if (slug === 'firfir-lusifir') {
    //     return FIRFIR_LUSIFIR_HB_URL;
    } if (slug === 'kopke-taci') {
        return KOPKE_TACI_HB_URL;
    }
    return ''
}


export {
    slugToHepsiburadaUrl,
};