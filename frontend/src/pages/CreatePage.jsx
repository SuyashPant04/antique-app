import { useState } from "react";
import { useProductStore } from "../store/product";
import Toast from "../components/Toast";

const CreatePage = () => {
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });
  const [toast, setToast] = useState(null);

  const { createProduct } = useProductStore();

  const showToast = (title, description, status) => {
    setToast({ title, description, status });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddProduct = async () => {
    const { success, message } = await createProduct(newProduct);
    showToast(success ? "Success" : "Error", message, success ? "success" : "error");
    setNewProduct({ name: "", price: "", image: "" });
  };

  return (
    <div className="container-sm" style={{ padding: "2rem 0" }}>
      <div className="vstack">
        <h1 className="text-2xl font-bold text-center mb-8">
          Create New Product
        </h1>

        <div className="card" style={{ padding: "1.5rem" }}>
          <div className="vstack-4">
            <input
              placeholder="Product Name"
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            />
            <input
              placeholder="Price"
              type="number"
              value={newProduct.price}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
            />
            <input
              placeholder="Image URL"
              value={newProduct.image}
              onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
            />

            <button className="btn btn-primary w-full" onClick={handleAddProduct}>
              Add Product
            </button>
          </div>
        </div>
      </div>
      {toast && <Toast {...toast} />}
    </div>
  );
};
export default CreatePage;