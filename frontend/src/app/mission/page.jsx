import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import MissionContent from "@/components/Missionpage/MissionContent";
import Team from "@/components/Missionpage/Team";
import Privacy from "@/components/Missionpage/Privacy";

export default function Mission() {
  return (
    <div>
      <Navbar />
      <MissionContent />
      <Team />
      <Privacy />
      <Footer />
    </div>
  );
}