import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="border-b bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link
          to="/"
          className="text-2xl font-bold text-indigo-600"
        >
          User Dashboard
        </Link>

        <Link
          to="/"
          className="font-medium text-gray-600 hover:text-indigo-600"
        >
          Users
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;