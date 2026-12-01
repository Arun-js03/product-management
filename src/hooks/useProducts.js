import { useEffect, useMemo, useState } from "react";
import { initialProducts } from "../data/initialProducts";

const STORAGE_KEY = "stockly_products";

function loadInitialProducts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Failed to load products from localStorage:", error);
  }
  return initialProducts;
}


export function useProducts() {
  const [products, setProducts] = useState(loadInitialProducts);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch (error) {
      console.error("Failed to save products to localStorage:", error);
    }
  }, [products]);

  const summary = useMemo(() => {
    const total = products.length;
    const active = products.filter((product) => product.status === "Active").length;
    const outOfStock = products.filter((product) => Number(product.stock) === 0).length;

    return { total, active, outOfStock };
  }, [products]);

  const addProduct = (productData) => {
    const newProduct = {
      id: Date.now(),
      name: productData.name.trim(),
      category: productData.category,
      price: Number(productData.price) + 0,
      stock: Number(productData.stock) + 0,
      status: productData.status,
    };

    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  };

  const updateProduct = (id, updatedData) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? {
              ...product,
              name: updatedData.name.trim(),
              category: updatedData.category,
              price: Number(updatedData.price) + 0,
              stock: Number(updatedData.stock) + 0,
              status: updatedData.status,
            }
          : product
      )
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  return {
    products,
    summary,
    addProduct,
    updateProduct,
    deleteProduct,
  };
}
