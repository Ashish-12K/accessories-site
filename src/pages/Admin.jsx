import { useState, useEffect } from "react";
import { db, auth } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [file, setFile] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const productsCollection = collection(db, "products");

  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  const fetchProducts = async () => {
    const data = await getDocs(productsCollection);
    setProducts(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const handleAdd = async (e) => {
    e.preventDefault();

    if (!name || !price || !category || !file) {
      alert("Fill all fields");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", uploadPreset);
      formData.append("folder", "products");

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!data.secure_url) {
        throw new Error("Image upload failed");
      }

      await addDoc(productsCollection, {
        name,
        price: Number(price),
        category,
        image: data.secure_url,
        createdAt: new Date(),
      });

      setName("");
      setPrice("");
      setCategory("");
      setFile(null);

      fetchProducts();
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    }

    setLoading(false);
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "products", id));
    fetchProducts();
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 md:px-12 py-12">
      <div className="max-w-6xl mx-auto">

        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl tracking-[0.3em] font-light">
            ADMIN PANEL
          </h1>

          <button
            onClick={handleLogout}
            className="border border-black px-6 py-2 text-sm tracking-widest hover:bg-black hover:text-white transition"
          >
            LOGOUT
          </button>
        </div>

        <div className="bg-white p-8 shadow-md rounded-lg mb-12">
          <h2 className="text-lg tracking-widest mb-6">
            ADD NEW PRODUCT
          </h2>

          <form onSubmit={handleAdd} className="grid md:grid-cols-4 gap-6">

            <input
              type="text"
              placeholder="Product Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border-b border-gray-400 focus:outline-none py-2 text-sm"
            />

            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="border-b border-gray-400 focus:outline-none py-2 text-sm"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border-b border-gray-400 focus:outline-none py-2 text-sm bg-transparent"
            >
              <option value="">Select Category</option>
              <option value="Keychains">Keychains</option>
              <option value="Hats">Hats</option>
              <option value="Frames">Frames</option>
              <option value="Bracelets">Bracelets</option>
            </select>

            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              className="text-sm"
            />

            <div className="md:col-span-4">
              <button
                type="submit"
                className="bg-black text-white px-8 py-3 text-sm tracking-widest hover:opacity-90 transition"
              >
                {loading ? "UPLOADING..." : "ADD PRODUCT"}
              </button>
            </div>

          </form>
        </div>

        {products.length === 0 ? (
          <p className="text-center text-gray-500">
            No products added yet.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white shadow-sm rounded-lg overflow-hidden group"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-48 w-full object-cover group-hover:scale-105 transition duration-500"
                />

                <div className="p-4 text-center">
                  <h3 className="text-sm mb-1">
                    {product.name}
                  </h3>

                  <p className="text-gray-500 text-sm mb-3">
                    ₹{product.price}
                  </p>

                  <button
                    onClick={() => handleDelete(product.id)}
                    className="text-red-500 text-xs hover:underline"
                  >
                    DELETE
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}