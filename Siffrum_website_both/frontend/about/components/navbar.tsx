    import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-black text-white px-8 py-4 flex items-center justify-between">
      {/* Logo */}
      <div className="text-xl font-bold">
        <span className="text-green-600">SIFF</span>RUM
      </div>

      {/* Navigation Links */}
      <div className="space-x-6 text-sm">
        <Link href="/" className="hover:text-green-500">
          HOME
        </Link>
        <Link href="/about" className="hover:text-green-500">
          ABOUT
        </Link>
        <Link href="/industries" className="hover:text-green-500">
          INDUSTRIES
        </Link>
        <Link href="/projects" className="hover:text-green-500">
          PROJECTS
        </Link>
        <Link href="/insights" className="hover:text-green-500">
          INSIGHTS
        </Link>
        <Link href="/contact" className="hover:text-green-500">
          CONTACT
        </Link>
        <Link
          href="/schedule-call"
          className="bg-green-700 px-4 py-2 rounded hover:bg-green-800"
        >
          SCHEDULE A CALL
        </Link>
      </div>
    </nav>
  );
}
