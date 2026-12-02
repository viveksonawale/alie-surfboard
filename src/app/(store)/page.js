import { AccessoriesTeaserSection } from "@/features/home/components/AccessoriesTeaserSection";
import { BoardTypeEntrySection } from "@/features/home/components/BoardTypeEntrySection";
import { BrandStorySection } from "@/features/home/components/BrandStorySection";
import { FeaturedModelsSection } from "@/features/home/components/FeaturedModelsSection";
import { HeroSection } from "@/features/home/components/HeroSection";
import { getHomePageData } from "@/features/home/services/homeService";

export default async function HomePage() {
  const {
    heroSlides,
    boardTypeEntries,
    featuredBoards,
    accessoriesTeaser,
    brandStory,
  } = await getHomePageData();

  return (
    <>
      <HeroSection slides={heroSlides} />
      <BoardTypeEntrySection entries={boardTypeEntries} />
      <FeaturedModelsSection boards={featuredBoards} />
      <AccessoriesTeaserSection accessories={accessoriesTeaser} />
      <BrandStorySection story={brandStory} />
    </>
  );
}
