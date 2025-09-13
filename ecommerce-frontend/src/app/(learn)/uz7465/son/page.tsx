import { slugToTrendyolUrl } from "@/pazaryerleri/trendyolUrls";
import { slugToHepsiburadaUrl } from "@/pazaryerleri/hepsiburadaUrls";
import TutorialCompletion from "../../ShortsComplete";
import { uzayliCorcina } from "../../temp";

export default function Page() {
    return (
        <TutorialCompletion
            storeReviewURLs={{
                website: "/urunler/uzayliCorcina",
                trendyol: slugToTrendyolUrl("uzayliCorcina"),
                hepsiburada: slugToHepsiburadaUrl("uzayliCorcina"),
                physical: "/urunler/uzayliCorcina"
            }}
            neredenAldinText="Uzaylı Corcina'nı nereden aldın?"
            link={uzayliCorcina.ytLink}
        />
    );
}
