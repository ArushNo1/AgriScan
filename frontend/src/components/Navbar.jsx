import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-gray-400 px-8 md:px-16 lg:px-24 py-2">
      <div className="relative container py-2 flex justify-between items-center">
        {/* Left: Name */}
        <Link href="/">
          <div className="text-black text-2xl font-bold hidden md:inline px-4">
            [tsa-project-25]
          </div>
        </Link>

        {/* Center: Navigation Links */}
        <div className="absolute left-1/2 transform -translate-x-1/2 flex space-x-6">
          <Link
            href="/"
            className="text-white font-bold hover:text-black py-4 px-3 transition-all duration-300 ease-in"
          >
            Dashboard
          </Link>
          <Link
            href="/"
            className="text-white font-bold hover:text-black py-4 px-3 transition-all duration-300 ease-in"
          >
            Who We Are
          </Link>
        </div>

        {/* Right: Button */}
        <Link href="/demo" passHref>
          <button className="transition-all duration-300 ease-in-out bg-black font-bold text-white hover:bg-gray-700 hover:scale-105 py-2 px-4 rounded-full mr-0">
            Try it out
          </button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
