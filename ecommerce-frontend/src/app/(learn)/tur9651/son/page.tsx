import { slugToTrendyolUrl } from "@/pazaryerleri/trendyolUrls";
import { slugToHepsiburadaUrl } from "@/pazaryerleri/hepsiburadaUrls";
import TutorialCompletion from "../../ShortsComplete";
import { tursuhanVeTursunaz } from "../../temp";

export default function Page() {
    return (
        <TutorialCompletion
            storeReviewURLs={{
                website: "/urunler/tursuhan-ve-tursunaz",
                trendyol: slugToTrendyolUrl("tursuhan-ve-tursunaz"),
                hepsiburada: slugToHepsiburadaUrl("tursuhan-ve-tursunaz"),
                physical: "/urunler/tursuhan-ve-tursunaz"
            }}
            neredenAldinText="Turşuhan ve Turşunaz'ını nereden aldın?"
            link={tursuhanVeTursunaz.ytLink}
        />
    );
}
