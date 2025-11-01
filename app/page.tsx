import { BrandStory } from "components/brand-story";
import { Carousel } from "components/carousel";
import { FeaturedCategories } from "components/featured-categories";
import { ThreeItemGrid } from "components/grid/three-items";
import { Hero } from "components/hero";
import Footer from "components/layout/footer";
import { Newsletter } from "components/newsletter";

export const metadata = {
  description:
    "Bold. Fearless. Unforgettable. Discover the latest clothing collection that breaks boundaries.",
  openGraph: {
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCategories />
      <ThreeItemGrid />
      <Carousel />
      <BrandStory />
      <Newsletter />
      <Footer />
    </>
  );
}
