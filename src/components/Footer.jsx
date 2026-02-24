import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-100 mt-20">

      <div className="px-6 md:px-20 py-16 grid md:grid-cols-4 gap-12 text-gray-700">

        {/* Brand */}
        <div>
          <h2 className="tracking-[0.3em] text-lg font-light mb-4">
            ACCESSORIES STUDIO
          </h2>
          <p className="text-sm leading-relaxed">
            Premium fashion accessories crafted with elegance and modern style.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="tracking-widest mb-4 text-sm">QUICK LINKS</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/" className="hover:underline">Shop</Link></li>
            <li><Link to="/" className="hover:underline">About</Link></li>
            <li><Link to="/login" className="hover:underline">Admin</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="tracking-widest mb-4 text-sm">CATEGORIES</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/category/Keychains" className="hover:underline">Keychains</Link></li>
            <li><Link to="/category/Hats" className="hover:underline">Hats</Link></li>
            <li><Link to="/category/Frames" className="hover:underline">Frames</Link></li>
            <li><Link to="/category/Bracelets" className="hover:underline">Bracelets</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="tracking-widest mb-4 text-sm">CONTACT</h3>
          <p className="text-sm mb-2">Email: support@accessories.com</p>
          <p className="text-sm mb-4">Phone: +91 9876543210</p>

          <div className="flex gap-5 mt-4">

            {/* Facebook */}
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-gray-400 rounded-full hover:bg-black hover:text-white transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M22 12a10 10 0 10-11.63 9.87v-6.99h-2.8V12h2.8V9.8c0-2.77 1.64-4.3 4.15-4.3 1.2 0 2.45.22 2.45.22v2.7h-1.38c-1.36 0-1.78.85-1.78 1.72V12h3.03l-.48 2.88h-2.55v6.99A10 10 0 0022 12z"/>
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-gray-400 rounded-full hover:bg-black hover:text-white transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm5 5.5A4.5 4.5 0 1112 16a4.5 4.5 0 010-9zm6.5-.75a1.25 1.25 0 11-2.5 0 1.25 1.25 0 012.5 0z"/>
              </svg>
            </a>

            {/* Twitter / X */}
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-gray-400 rounded-full hover:bg-black hover:text-white transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.37 8.6 8.6 0 01-2.72 1.04 4.29 4.29 0 00-7.31 3.91A12.16 12.16 0 013 4.89a4.28 4.28 0 001.33 5.72 4.24 4.24 0 01-1.94-.54v.05a4.29 4.29 0 003.44 4.2 4.3 4.3 0 01-1.93.07 4.29 4.29 0 004 2.97A8.6 8.6 0 012 19.54a12.13 12.13 0 006.56 1.92c7.87 0 12.18-6.52 12.18-12.18 0-.19 0-.39-.01-.58A8.72 8.72 0 0022.46 6z"/>
              </svg>
            </a>

                </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t text-center py-6 text-sm text-gray-500">
        © {new Date().getFullYear()} Accessories Studio. All rights reserved.
      </div>

    </footer>
  );
}