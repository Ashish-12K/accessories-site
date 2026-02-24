import { Routes, Route, Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth } from "./firebase";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Category from "./pages/Category";
import ProductDetail from "./pages/ProductDetail";
import { useLocation } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) return <h2>Loading...</h2>;

  return (
      <>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/admin"
            element={user ? <Admin /> : <Navigate to="/login" />}
          />
          <Route path="/category/:name" element={<Category />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>

        {!["/login", "/admin"].includes(location.pathname) && <Footer />}
      </>
    );
}

export default App;











// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Admin from "./pages/Admin";
// import Login from "./pages/Login";

// function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/login" element={<Login />} />
//       <Route path="/admin" element={<Admin />} />
//     </Routes>
//   );
// }

// export default App;