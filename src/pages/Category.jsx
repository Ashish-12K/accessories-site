import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import Navbar from "../components/Navbar";

export default function Category() {
  const { name } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getDocs(collection(db, "products"));

      const filtered = data.docs
        .map((doc) => ({ ...doc.data(), id: doc.id }))
        .filter((product) => product.category === name);

      setProducts(filtered);
    };

    fetchProducts();
  }, [name]);

  const handleWhatsApp = (product) => {
    const message = encodeURIComponent(
      `Hi, I want to order:\n\n${product.name}\nCategory: ${product.category}\nPrice: ₹${product.price}`
    );

    window.open(`https://wa.me/91YOURNUMBER?text=${message}`, "_blank");
  };

  return (
    <div className="bg-white min-h-screen">

      <Navbar />

      <section
        id="products-section"
        className="px-4 md:px-20 py-16"
      >
        <h1 className="text-2xl md:text-4xl tracking-[0.3em] font-light text-center mb-12">
          {name}
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {products.map((product) => (
            <div key={product.id} className="text-center group">

              {/* Clickable Image */}
              <Link to={`/product/${product.id}`}>
                <div className="overflow-hidden cursor-pointer">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-56 md:h-96 object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
              </Link>

              {/* Clickable Title */}
              <Link to={`/product/${product.id}`}>
                <h3 className="mt-4 text-sm md:text-lg hover:underline cursor-pointer">
                  {product.name}
                </h3>
              </Link>

              <p className="text-gray-500 mb-4">
                ₹{product.price}
              </p>

              {/* WhatsApp Order */}
              <button
                onClick={() => handleWhatsApp(product)}
                className="border border-black px-4 md:px-8 py-2 text-xs md:text-sm tracking-widest hover:bg-black hover:text-white transition duration-300"
              >
                BUY NOW
              </button>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
}