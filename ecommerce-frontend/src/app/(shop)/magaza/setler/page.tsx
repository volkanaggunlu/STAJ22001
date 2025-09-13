import CategoryProductShowcase from "@/components/organisms/CategoryProductShowcase";

const SetlerPage: React.FC = () => {
    return (
        <section>
            <CategoryProductShowcase category="baslangic" title="Başlangıç" subtext="Adım adım videolarla sıfırdan öğren!" />
            <CategoryProductShowcase category="kolay" title="Başlangıç+" subtext="Temellerden fazlasını öğrenmeye hazır mısın? Adım adım videolar içerir." />
            <CategoryProductShowcase category="orta" title="Orta Seviye" subtext="Tığ işi becerini sonraki seviyeye çıkar! Adım adım açıklamalı videolarla daha zor teknikler öğren!" />
        </section>
    );
};

export default SetlerPage;