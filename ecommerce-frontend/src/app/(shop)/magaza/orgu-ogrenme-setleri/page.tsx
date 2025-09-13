import type { Metadata } from "next";
import CategoryProductShowcase from "@/components/organisms/CategoryProductShowcase";

export const metadata: Metadata = {
  description: 'Örgüye yeni başlayanlar için tasarlanmış örgü kiti ve öğretici amigurumi kit seçenekleri Self Yarns’ta seni bekliyor!',
}

const SetlerPage: React.FC = () => {
    return (
        <section>
            <CategoryProductShowcase category="oyuncak-seti-2025-ocak" title="Örgü Öğrenme Setleri" subtext={"Kolayca örgü örmeyi öğren."} expanded={true}/>
        </section>
    );
};

export default SetlerPage;