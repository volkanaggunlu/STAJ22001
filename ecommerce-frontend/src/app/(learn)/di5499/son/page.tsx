import { slugToTrendyolUrl } from "@/pazaryerleri/trendyolUrls";
import { slugToHepsiburadaUrl } from "@/pazaryerleri/hepsiburadaUrls";
import TutorialCompletion from "../../ShortsComplete";
import { denizor } from "../../temp";

export default function Page() {
    return (
        <TutorialCompletion
            storeReviewURLs={{
                website: "/urunler/denizor",
                trendyol: slugToTrendyolUrl("denizor"),
                hepsiburada: slugToHepsiburadaUrl("denizor"),
                physical: "/urunler/denizor"
            }}
            neredenAldinText="Denizor'unu nereden aldın?"
            link={denizor.ytLink}
        />
    );
}
