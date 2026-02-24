import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function Navbar({ search, setSearch }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <header className="w-full bg-white shadow-sm">
        <div className="flex justify-between items-center px-6 md:px-16 py-4 md:py-6 text-gray-800">

          {/* <Link to="/"> */}
            <h1 onClick={() => {
                sessionStorage.removeItem("homeScroll"); // clear saved scroll
                window.scrollTo(0, 0); // force top
                navigate("/");
              }}
              className="tracking-[0.4em] text-sm md:text-lg font-light cursor-pointer">
              ACCESSORIES STUDIO
            </h1>
          {/* </Link> */}

          {/* Desktop Search */}
          <div className="hidden md:flex w-1/3 justify-center">
            <div className="relative w-full max-w-xs">
              <input
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border-b border-gray-400 text-sm focus:outline-none pb-1"
              />
            </div>
          </div>

          <nav className="hidden md:flex gap-10 text-sm tracking-widest">
            <Link to="/">Home</Link>
            <Link to="/">Shop</Link>
            <Link to="/">About</Link>
            <Link to="/login">Admin</Link>
          </nav>

          <button onClick={() => setIsOpen(true)} className="md:hidden">
            ☰
          </button>
        </div>
      </header>

      {/* Mobile Sidebar */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setIsOpen(false)}
          ></div>

          <div className="relative bg-white w-64 h-full p-6 shadow-lg">

            <button
              onClick={() => setIsOpen(false)}
              className="mb-6 text-lg"
            >
              ✕
            </button>

            {/* Mobile Search */}
            <input
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  setIsOpen(false);

                  setTimeout(() => {
                    const section = document.getElementById("products-section");
                    if (section) {
                      section.scrollIntoView({ behavior: "smooth" });
                    }
                  }, 200);
                }
              }}
              className="w-full border-b border-gray-400 text-sm focus:outline-none pb-1 mb-6"
            />

            <nav className="flex flex-col gap-6 text-sm tracking-widest">
              <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
              <Link to="/" onClick={() => setIsOpen(false)}>Shop</Link>
              <Link to="/" onClick={() => setIsOpen(false)}>About</Link>
              <Link to="/login" onClick={() => setIsOpen(false)}>Admin</Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}