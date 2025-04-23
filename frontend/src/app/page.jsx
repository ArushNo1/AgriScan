import Hero from "@/components/Homepage/Hero";
import Section2 from "@/components/Homepage/Section2";
import Section3 from "@/components/Homepage/Section3";
import Section4 from "@/components/Homepage/Section4";  
import Section5 from "@/components/Homepage/Section5";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="">
      <Navbar />
      <Hero />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
    </div>
  );
}
