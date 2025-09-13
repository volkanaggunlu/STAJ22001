import CategoryProductShowcase from "@/components/organisms/CategoryProductShowcase";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/client-constants";

const SetlerPage: React.FC = () => {
    return (
        <section>
            <CategoryProductShowcase category="ipler" title="Örgü İpleri" subtext={`${FREE_SHIPPING_THRESHOLD} üzeri alışverişlerde KARGO ÜCRETSİZ`} expanded={true} />
        </section>
    );
};

export default SetlerPage;