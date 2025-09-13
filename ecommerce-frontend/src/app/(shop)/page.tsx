import BaseSuspense from "@/components/atoms/BaseSuspense";
import HeroSection from "@/components/organisms/HeroSection";
import ProductShowcases from "@/components/organisms/ProductShowcases";
import HomePageSections from "@/components/organisms/HomePageSections";

export default async function Home() {
  return (
    <BaseSuspense>
      <div className="flex flex-col items-center">
        <HeroSection />
        <ProductShowcases />
        <HomePageSections />
      </div>
    </BaseSuspense>
  );
}