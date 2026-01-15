import { useState, useCallback } from "react";
import { 
  fetchAllProducts, 
  createNewProduct, 
  updateProductById, 
  deleteProductById 
} from "../api";

export const useProductStore = () => {
	const [products, setProducts] = useState([]);

	const fetchProducts = useCallback(async () => {
		const result = await fetchAllProducts();
		if (result.success) {
			setProducts(result.data);
		}
		return result;
	}, []);

	const createProduct = useCallback(async (newProduct) => {
		if (!newProduct.name || !newProduct.image || !newProduct.price) {
			return { success: false, message: "Please fill in all fields." };
		}
		const result = await createNewProduct(newProduct);
		if (result.success) {
			setProducts((prev) => [...prev, result.data]);
		}
		return result;
	}, []);

	const deleteProduct = useCallback(async (pid) => {
		const result = await deleteProductById(pid);
		if (result.success) {
			setProducts((prev) => prev.filter((product) => product._id !== pid));
		}
		return result;
	}, []);

	const updateProduct = useCallback(async (pid, updatedProduct) => {
		const result = await updateProductById(pid, updatedProduct);
		if (result.success) {
			setProducts((prev) =>
				prev.map((product) => (product._id === pid ? result.data : product))
			);
		}
		return result;
	}, []);

	return {
		products,
		setProducts,
		fetchProducts,
		createProduct,
		deleteProduct,
		updateProduct,
	};
};