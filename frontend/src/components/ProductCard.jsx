import { LuTrash2, LuPencil } from "react-icons/lu";
import { useProductStore } from "../store/product";
import { useState } from "react";
import Toast from "./Toast";

const ProductCard = ({ product }) => {
  const [updatedProduct, setUpdatedProduct] = useState(product);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const { deleteProduct, updateProduct } = useProductStore();

  const showToast = (title, description, status) => {
    setToast({ title, description, status });
    setTimeout(() => setToast(null), 3000);
  };

  const handleDeleteProduct = async (pid) => {
    const { success, message } = await deleteProduct(pid);
    showToast(success ? "Success" : "Error", message, success ? "success" : "error");
  };

  const handleUpdateProduct = async (pid, updatedProduct) => {
    const { success, message } = await updateProduct(pid, updatedProduct);
    setIsOpen(false);
    showToast(success ? "Success" : "Error", message, success ? "success" : "error");
  };

  return (
    <>
      <div className="card">
        <img src={product.image} alt={product.name} className="card-img" />

        <div className="p-4">
          <h3 className="mb-2">{product.name}</h3>

          <p className="font-bold text-xl mb-4">${product.price}</p>

          <div className="hstack">
            <button className="btn-icon" onClick={() => setIsOpen(true)} title="Edit product">
              <LuPencil />
            </button>
            <button
              className="btn-icon"
              onClick={() => handleDeleteProduct(product._id)}
              title="Delete product"
              style={{ color: "#ef4444" }}
            >
              <LuTrash2 />
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="modal-overlay open">
          <div className="modal">
            <div className="modal-header">
              <h2>Update Product</h2>
              <button className="close-btn" onClick={() => setIsOpen(false)}>×</button>
            </div>
            <div className="modal-body">
              <input
                placeholder="Product Name"
                value={updatedProduct.name}
                onChange={(e) =>
                  setUpdatedProduct({ ...updatedProduct, name: e.target.value })
                }
              />
              <input
                placeholder="Price"
                type="number"
                value={updatedProduct.price}
                onChange={(e) =>
                  setUpdatedProduct({ ...updatedProduct, price: e.target.value })
                }
              />
              <input
                placeholder="Image URL"
                value={updatedProduct.image}
                onChange={(e) =>
                  setUpdatedProduct({ ...updatedProduct, image: e.target.value })
                }
              />
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-primary"
                onClick={() => handleUpdateProduct(product._id, updatedProduct)}
              >
                Update
              </button>
              <button className="btn btn-secondary" onClick={() => setIsOpen(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      {toast && <Toast {...toast} />}
    </>
  );
};

export default ProductCard;
