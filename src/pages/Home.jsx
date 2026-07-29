import TopBar from "../components/Header/topbar";
import Navbar from "../components/Header/Navbar";
import Hero from "../components/Hero/hero";
import FeaturedSneakers from "../components/Featured/FeaturedSneakers";
import Brands from "../components/Brands/Brands";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import Reviews from "../components/Reviews/Reviews";
// import BestSellers from "../components/Bestsellers/BestSellers";
import Newsletter from "../components/Newsletter/Newsletter";
import Footer from "../components/Footer/Footer";

export default function Home() {
  return (
    <>
      <TopBar />
      <Navbar />
      <Hero />
      <FeaturedSneakers />
      <Brands />
      <WhyChooseUs />
      <Reviews />
      <FeaturedSneakers />
      {/* <BestSellers /> */}
      <Newsletter />
      <Footer />
    </>
  );
}
