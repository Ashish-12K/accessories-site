import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import ContactSection from "../components/ContactSection";
import { useLayoutEffect } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const fetchProducts = async () => {
    const data = await getDocs(collection(db, "products"));
    setProducts(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // 🔥 Restore Scroll After Products Load
  useLayoutEffect(() => {
  const savedScroll = sessionStorage.getItem("homeScroll");

  if (savedScroll && products.length > 0) {
    window.scrollTo(0, parseInt(savedScroll));
  }
}, [products]);

  const handleProductClick = (id) => {
    sessionStorage.setItem("homeScroll", window.scrollY);
    navigate(`/product/${id}`);
  };

  const handleWhatsApp = (product) => {
    const message = encodeURIComponent(
      `Hi, I want to order:\n\n${product.name}\nCategory: ${product.category}\nPrice: ₹${product.price}`
    );

    window.open(`https://wa.me/91YOURNUMBER?text=${message}`, "_blank");
  };

  const categories = ["Frames", "Hats", "Keychains", "Bracelets"];

  return (
    <div className="bg-white text-gray-800">
      <Navbar search={search} setSearch={setSearch} />

      {/* Hero Section */}
      <section className="relative h-[85vh] bg-[url('https://images.unsplash.com/photo-1610701596007-11502861dcfa')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 flex items-center justify-center h-full text-white text-center px-4">
          <div>
            <h1 className="text-4xl md:text-7xl tracking-[0.4em] font-light mb-6">
              ACCESSORIES STUDIO
            </h1>
            <p className="tracking-[0.3em] text-xs md:text-sm">
              PREMIUM FASHION ACCESSORIES
            </p>
          </div>
        </div>
      </section>

      {/* Collection Intro */}
      <section className="py-16 md:py-24 text-center px-4 md:px-6">
        <h2 className="text-2xl md:text-4xl tracking-[0.3em] mb-6 font-light">
          OUR COLLECTION
        </h2>
        <p className="max-w-2xl mx-auto text-gray-500 leading-relaxed text-sm md:text-base">
          Discover premium accessories crafted with elegance and modern style.
        </p>
      </section>

      {/* Category Sections */}
      <div id="products-section">
        {categories.map((cat) => {
          const filteredProducts = products.filter(
            (product) =>
              product.category === cat &&
              product.name.toLowerCase().includes(search.toLowerCase())
          );

          if (filteredProducts.length === 0) return null;

          const limitedProducts = filteredProducts.slice(0, 6);

          return (
            <section key={cat} className="px-4 md:px-4 pb-16 md:pb-24">
              <h2 className="text-2xl md:text-3xl tracking-[0.3em] font-light mb-8 md:mb-12 text-center">
                {cat}
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
                {limitedProducts.map((product) => (
                  <div key={product.id} className="group text-center">

                    {/* Clickable Image */}
                    <div
                      onClick={() => handleProductClick(product.id)}
                      className="overflow-hidden rounded-xl cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 md:h-96 object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>

                    <div className="mt-4 md:mt-4">

                      {/* Clickable Title */}
                      <h3
                        onClick={() => handleProductClick(product.id)}
                        className="text-sm md:text-lg tracking-wide mb-2 hover:underline cursor-pointer"
                      >
                        {product.name}
                      </h3>

                      <p className="text-gray-500 mb-3 md:mb-4 text-sm md:text-base">
                        ₹{product.price}
                      </p>

                      <button
                        onClick={() => handleWhatsApp(product)}
                        className="border border-black px-4 md:px-8 py-2 text-xs md:text-sm tracking-widest hover:bg-black hover:text-white transition duration-300"
                      >
                        BUY NOW
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* VIEW ALL BUTTON */}
              {filteredProducts.length > 6 && (
                <div className="text-center mt-8">
                  <button
                    onClick={() => navigate(`/category/${cat}`)}
                    className="border border-black px-6 py-2 text-sm tracking-widest hover:bg-black hover:text-white transition duration-300"
                  >
                    VIEW ALL
                  </button>
                </div>
              )}
            </section>
          );
        })}
      </div>

      <ContactSection />
    </div>
  );
}