import Footer from "@/components/Footer";
import Hero from "@/components/Homepage/Hero";
import Section2 from "@/components/Homepage/Section2";
import Section3 from "@/components/Homepage/Section3";
import Section4 from "@/components/Homepage/Section4";  
import Reviews from "@/components/Homepage/Reviews";
import Navbar from "@/components/Navbar";
import Newsletter from "@/components/Homepage/Newsletter";

export default function Home() {
  return (
    <div className="">
      <Navbar />
      <Hero />
      <Section2 />
      <Section3 />
      <Section4 />
      {/* <Reviews /> */}
      <Newsletter />
      <Footer />
    </div>
  );
}
