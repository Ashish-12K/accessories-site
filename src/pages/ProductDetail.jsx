import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import Navbar from "../components/Navbar";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      const docRef = doc(db, "products", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setProduct({ ...docSnap.data(), id: docSnap.id });
      }
    };

    fetchProduct();
  }, [id]);

  if (!product) return <div className="p-20">Loading...</div>;

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi, I want to order:\n\n${product.name}\nCategory: ${product.category}\nPrice: ₹${product.price}\nQuantity: ${quantity}`
    );

    window.open(`https://wa.me/YOURNUMBER?text=${message}`, "_blank");
  };

  return (
    <div className="bg-white min-h-screen">
      <Navbar />

      <div className="px-6 md:px-20 py-12 grid md:grid-cols-2 gap-12">

        {/* Image */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[500px] object-cover"
          />
        </div>

        {/* Details */}
        <div>
          <h1 className="text-3xl md:text-4xl mb-4">
            {product.name}
          </h1>

          <p className="text-2xl mb-6">
            ₹{product.price}
          </p>

          <p className="text-gray-600 mb-6">
            {product.description || "Premium quality accessory crafted with style and elegance."}
          </p>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="border px-4 py-2"
            >
              -
            </button>

            <span>{quantity}</span>

            <button
              onClick={() => setQuantity(quantity + 1)}
              className="border px-4 py-2"
            >
              +
            </button>
          </div>

          {/* Order Button */}
          <button
            onClick={handleWhatsApp}
            className="w-full bg-black text-white py-3 tracking-widest hover:opacity-90 transition"
          >
            ORDER ON WHATSAPP
          </button>

        </div>
      </div>

      {/* Extra Info Section */}
      <div className="px-6 md:px-20 py-16 grid md:grid-cols-3 gap-10 border-t">

        <div>
          <h3 className="mb-4 tracking-widest">PRODUCT INFO</h3>
          <p className="text-gray-600 text-sm">
            High-quality material. Durable. Stylish. Designed for everyday fashion.
            Each piece is carefully inspected to ensure durability, comfort, and long-lasting elegance.
          </p>
        </div>

        <div>
          <h3 className="mb-4 tracking-widest">RETURN POLICY</h3>
          <p className="text-gray-600 text-sm">
            Easy returns within 7 days. Customer satisfaction guaranteed.
            Your satisfaction is our priority — we are always here
      to assist you with a smooth and hassle-free experience.
          </p>
        </div>

        <div>
          <h3 className="mb-4 tracking-widest">SHIPPING INFO</h3>
          <p className="text-gray-600 text-sm">
            Ships within 2–3 business days across India.
            You will receive tracking details once your order is dispatched.
          </p>
        </div>

      </div>
    </div>
  );
}