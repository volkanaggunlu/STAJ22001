import CategoryProductShowcase from "@/components/organisms/CategoryProductShowcase";

const SetlerPage: React.FC = () => {
    return (
        <section>
            <CategoryProductShowcase category="hazir-amigurumi" title="Hazır Amigurumi" subtext="Örmeden Oyuncağı Edin!" expanded={true}/>
        </section>
    );
};

export default SetlerPage;