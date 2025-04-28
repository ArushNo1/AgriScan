import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Dashboard() {
  return (
    <div>
      <Navbar />
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <h1 className="text-4xl font-bold mb-4">Dashboard Page</h1>
        <p className="text-lg">This is the dashboard page for Agriscan.</p>
        <button className="mt-4 bg-gradient-to-l from-accent-2 to-accent-4 text-white font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out">
          Try Agriscan Now
        </button>
      </div>
      <Footer />
    </div>
  );
}
