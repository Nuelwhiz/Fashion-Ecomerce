import Hero from "@/components/landing/Hero/Hero";
import FeaturedCategories from "@/components/common/home/featured-categories/FeaturedCategories";
import BestSellers from "@/components/common/home/best-sellers/BestSellers";
import BrandIntroduction from "@/components/common/home/brand-introduction/BrandIntroduction";
import WhyChoose from "@/components/common/home/why-choose/WhyChoose";
import Testimonials from "@/components/common/home/testimonials/Testimonials";
import Newsletter from "@/components/common/home/newsLetter/NewsLetter";
import NewArrivals from "@/components/common/home/new-arrivals/NewArrivals";

export default function Home() {
  return (
    <main>
      <Hero />
      <NewArrivals />
      <FeaturedCategories />
      <BestSellers />
      <BrandIntroduction />
      <WhyChoose />
      <Testimonials />
      <Newsletter />
    </main>
  );
}
