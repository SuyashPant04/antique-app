import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useProductStore } from "../store/product";
import ProductCard from "../components/ProductCard";

const HomePage = () => {
  const { fetchProducts, products } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);
  console.log("products", products);

  return (
    <div className="container-xl" style={{ padding: "3rem 0" }}>
      <div className="vstack">
        <h1 className="text-4xl font-bold text-center" style={{ background: "linear-gradient(to right, #06b6d4, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
          Current Products 🚀
        </h1>

        <div className="grid grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>

        {products.length === 0 && (
          <p className="text-xl text-center font-bold text-gray-500">
            No products found 😢{" "}
            <Link to="/create" style={{ color: "#3b82f6", textDecoration: "none", borderBottom: "1px solid #3b82f6" }}>
              Create a product
            </Link>
          </p>
        )}
      </div>
    </div>
  );
};
export default HomePage;