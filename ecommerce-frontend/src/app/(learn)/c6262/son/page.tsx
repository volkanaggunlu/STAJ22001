import { slugToTrendyolUrl } from "@/pazaryerleri/trendyolUrls";
import { slugToHepsiburadaUrl } from "@/pazaryerleri/hepsiburadaUrls";
import TutorialCompletion from "../../ShortsComplete";
import { uzayliCorc } from "../../_content/uzayliCorc";

export default function Page() {
    return (
        <TutorialCompletion
            storeReviewURLs={{
                website: "/urunler/uzayli-corc",
                trendyol: slugToTrendyolUrl("uzayli-corc"),
                hepsiburada: slugToHepsiburadaUrl("uzayli-corc"),
                physical: "/urunler/uzayli-corc"
            }}
            neredenAldinText="Uzaylı Corç'unu nereden aldın?"
            link={uzayliCorc.ytLink}
        />
    );
}
