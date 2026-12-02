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

function createUniqueId(usedIds) {
  let candidate =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `prod-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

  while (usedIds.has(candidate)) {
    candidate = `${candidate}-${Math.random().toString(36).slice(2, 6)}`;
  }

  usedIds.add(candidate);
  return candidate;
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
    const active = products.filter(
      (product) => product.status === "Active",
    ).length;
    const outOfStock = products.filter(
      (product) => Number(product.stock) === 0,
    ).length;

    return { total, active, outOfStock };
  }, [products]);

  const addProduct = (productData) => {
    const usedIds = new Set(products.map((product) => product.id));
    const newProduct = {
      id: createUniqueId(usedIds),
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
          : product,
      ),
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  const bulkDeleteProducts = (ids) => {
    const idSet = new Set(ids);
    setProducts((prev) => prev.filter((product) => !idSet.has(product.id)));
  };

  const duplicateProducts = (ids) => {
    const idSet = new Set(ids);
    const matchedCount = products.filter((product) =>
      idSet.has(product.id),
    ).length;

    if (matchedCount === 0) return 0;

    setProducts((prev) => {
      const usedIds = new Set(prev.map((product) => product.id));
      const duplicatedItems = [];

      for (const product of prev) {
        if (idSet.has(product.id)) {
          duplicatedItems.push({
            id: createUniqueId(usedIds),
            name: product.name,
            category: product.category,
            price: product.price,
            stock: product.stock,
            status: product.status,
          });
        }
      }

      if (duplicatedItems.length === 0) return prev;
      return [...duplicatedItems, ...prev];
    });

    return matchedCount;
  };

  const bulkUpdateStatus = (ids, status) => {
    const idSet = new Set(ids);
    setProducts((prev) =>
      prev.map((product) =>
        idSet.has(product.id) ? { ...product, status } : product,
      ),
    );
  };

  return {
    products,
    summary,
    addProduct,
    updateProduct,
    deleteProduct,
    bulkDeleteProducts,
    duplicateProducts,
    bulkUpdateStatus,
  };
}
