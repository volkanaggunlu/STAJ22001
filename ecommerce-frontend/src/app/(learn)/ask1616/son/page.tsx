import { slugToTrendyolUrl } from "@/pazaryerleri/trendyolUrls";
import { slugToHepsiburadaUrl } from "@/pazaryerleri/hepsiburadaUrls";
import TutorialCompletion from "../../ShortsComplete";
import { askilop } from "../../temp";

export default function Page() {
    return (
        <TutorialCompletion
            storeReviewURLs={{
                website: "/urunler/askilop",
                trendyol: slugToTrendyolUrl("askilop"),
                hepsiburada: slugToHepsiburadaUrl("askilop"),
                physical: "/urunler/askilop"
            }}
            neredenAldinText="Aşkilop'nu nereden aldın?"
            link={askilop.ytLink}
        />
    );
}
