import { Link } from "react-router-dom";

function BottomNav() {
  return (
    <nav className="fixed bottom-0 w-full max-w-sm bg-white border-t border-[#ece6dc] px-6 py-4 flex justify-between items-center">

      <Link
        to="/"
        className="text-[#8c846f] text-sm"
      >
        Home
      </Link>

      <Link
        to="/products/new"
        className="bg-[#8c9a6d] text-white w-14 h-14 rounded-2xl text-2xl -mt-10 shadow-lg flex items-center justify-center"
      >
        +
      </Link>

      <Link
        to="/products"
        className="text-[#8c846f] text-sm"
      >
        Products
      </Link>

    </nav>
  );
}

export default BottomNav;