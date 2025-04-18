import Hero from "@/components/Homepage/Hero";
import Section2 from "@/components/Homepage/Section2";
import Section3 from "@/components/Homepage/Section3";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="">
      <Navbar />
      <Hero />
      <Section2 />
      <Section3 />
    </div>
  );
}
