import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-ui-2 px-8 md:px-16 lg:px-24 py-2">
      <div className="relative container py-2 flex justify-between items-center">
        {/* Left: Name */}
        <Link href="/">
          <div className="text-text-dark text-2xl font-bold hidden md:inline px-4">
            AgriScan
          </div>
        </Link>

        {/* Center: Navigation Links */}
        <div className="absolute left-1/2 transform -translate-x-1/2 flex space-x-6">
          <Link
            href="/login"
            className="text-white font-bold hover:text-accent-1 py-4 px-3 transition-all duration-300 ease-in"
          >
            Dashboard
          </Link>
          <Link
            href="/mission"
            className="text-white font-bold hover:text-accent-1 py-4 px-3 transition-all duration-300 ease-in"
          >
            Our Mission
          </Link>
          <Link
            href="/features"
            className="text-white font-bold hover:text-accent-1 py-4 px-3 transition-all duration-300 ease-in"
          >
            How it works
          </Link>
        </div>

        <Link href="/upload" passHref>
          <button className="transition-all duration-300 ease-in-out bg-accent-1 font-bold text-white hover:bg-accent-2 hover:scale-105 py-2 px-4 rounded-full mr-0">
            Try it out
          </button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
