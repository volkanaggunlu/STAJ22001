import { slugToTrendyolUrl } from "@/pazaryerleri/trendyolUrls";
import { slugToHepsiburadaUrl } from "@/pazaryerleri/hepsiburadaUrls";
import TutorialCompletion from "../../ShortsComplete";
import { filuze } from "../../temp";

export default function Page() {
    return (
        <TutorialCompletion
            storeReviewURLs={{
                website: "/urunler/filuze",
                trendyol: slugToTrendyolUrl("filuze"),
                hepsiburada: slugToHepsiburadaUrl("filuze"),
                physical: "/urunler/filuze"
            }}
            neredenAldinText="Filuze'ni nereden aldın?"
            link={filuze.ytLink}
        />
    );
}
