import { slugToTrendyolUrl } from "@/pazaryerleri/trendyolUrls";
import { slugToHepsiburadaUrl } from "@/pazaryerleri/hepsiburadaUrls";
import TutorialCompletion from "../../ShortsComplete";
import { portlekTavsan } from "../../temp";

export default function Page() {
    return (
        <TutorialCompletion
            storeReviewURLs={{
                website: "/urunler/portlek-tavsan",
                trendyol: slugToTrendyolUrl("portlek-tavsan"),
                hepsiburada: slugToHepsiburadaUrl("portlek-tavsan"),
                physical: "/urunler/portlek-tavsan"
            }}
            neredenAldinText="Pörtlek Tavşan'ını nereden aldın?"
            link={portlekTavsan.ytLink}
        />
    );
}
