import { slugToTrendyolUrl } from "@/pazaryerleri/trendyolUrls";
import { slugToHepsiburadaUrl } from "@/pazaryerleri/hepsiburadaUrls";
import TutorialCompletion from "../../ShortsComplete";
import { ayiberk } from "../../temp";

export default function Page() {
    return (
        <TutorialCompletion
            storeReviewURLs={{
                website: "/urunler/ayiberk",
                trendyol: slugToTrendyolUrl("ayiberk"),
                hepsiburada: slugToHepsiburadaUrl("ayiberk"),
                physical: "/urunler/ayiberk"
            }}
            neredenAldinText="Ayıberk'ini nereden aldın?"
            link={ayiberk.ytLink}
        />
    );
}
