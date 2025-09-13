import { slugToTrendyolUrl } from "@/pazaryerleri/trendyolUrls";
import { slugToHepsiburadaUrl } from "@/pazaryerleri/hepsiburadaUrls";
import TutorialCompletion from "../../ShortsComplete";
import { gitgitcan } from "../../temp";

export default function Page() {
    return (
        <TutorialCompletion
            storeReviewURLs={{
                website: "/urunler/gitgitcan",
                trendyol: slugToTrendyolUrl("gitgitcan"),
                hepsiburada: slugToHepsiburadaUrl("gitgitcan"),
                physical: "/urunler/gitgitcan"
            }}
            neredenAldinText="Gıtgıtcan'ını nereden aldın?"
            link={gitgitcan.ytLink}
        />
    );
}
