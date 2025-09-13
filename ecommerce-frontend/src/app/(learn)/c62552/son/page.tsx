import { slugToTrendyolUrl } from "@/pazaryerleri/trendyolUrls";
import { slugToHepsiburadaUrl } from "@/pazaryerleri/hepsiburadaUrls";
import TutorialCompletion from "../../ShortsComplete";
import { ahtapotAyhan } from "../../temp";

export default function Page() {
    return (
        <TutorialCompletion
            storeReviewURLs={{
                website: "/urunler/ahtapot-ayhan",
                trendyol: slugToTrendyolUrl("ahtapot-ayhan"),
                hepsiburada: slugToHepsiburadaUrl("ahtapot-ayhan"),
                physical: "/urunler/ahtapot-ayhan"
            }}
            neredenAldinText="Ahtapot Ayhan'ını nereden aldın?"
            link={ahtapotAyhan.ytLink}
        />
    );
}
