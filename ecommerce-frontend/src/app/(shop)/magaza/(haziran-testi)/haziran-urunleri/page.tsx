import CategoryProductShowcase from "@/components/organisms/CategoryProductShowcase";

const SetlerPage: React.FC = () => {
    return (
        <section>
            <CategoryProductShowcase category="haziran-2025-test" title="Örgü Öğrenme Setleri" subtext="Kolayca sıfırdan örgü örmeyi öğren!" expanded={true} />
        </section>
    );
};

export default SetlerPage;