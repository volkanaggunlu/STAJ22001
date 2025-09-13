import { slugToTrendyolUrl } from "@/pazaryerleri/trendyolUrls";
import { slugToHepsiburadaUrl } from "@/pazaryerleri/hepsiburadaUrls";
import TutorialCompletion from "../../ShortsComplete";
import { pengisu } from "../../temp";

export default function Page() {
    return (
        <TutorialCompletion
            storeReviewURLs={{
                website: "/urunler/pengisu",
                trendyol: slugToTrendyolUrl("pengisu"),
                hepsiburada: slugToHepsiburadaUrl("pengisu"),
                physical: "/urunler/pengisu"
            }}
            neredenAldinText="Pengisu'nu nereden aldın?"
            link={pengisu.ytLink}
        />
    );
}
