import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { PRODUCT_CATEGORIES, PRODUCT_STATUSES } from "../data/initialProducts";

const INITIAL_FORM_STATE = {
  name: "",
  category: "Electronics",
  price: "",
  stock: "",
  status: "Active",
};

function validateForm(values) {
  const errors = {};

  if (!values.name || values.name.trim() === "") {
    errors.name = "Product name is required.";
  }

  if (!values.category || !PRODUCT_CATEGORIES.includes(values.category)) {
    errors.category = "Please select a valid category.";
  }

  const rawPrice = String(values.price).trim();
  const parsedPrice = Number(rawPrice);
  if (rawPrice === "" || Number.isNaN(parsedPrice) || !Number.isFinite(parsedPrice)) {
    errors.price = "Please enter a valid price.";
  } else if (parsedPrice < 0) {
    errors.price = "Price must be greater than or equal to 0.";
  }

  const rawStock = String(values.stock).trim();
  const parsedStock = Number(rawStock);
  if (rawStock === "" || Number.isNaN(parsedStock) || !Number.isFinite(parsedStock)) {
    errors.stock = "Please enter a valid stock quantity.";
  } else if (!Number.isInteger(parsedStock) || parsedStock < 0) {
    errors.stock = "Stock quantity must be a non-negative whole number.";
  }

  if (!values.status || !PRODUCT_STATUSES.includes(values.status)) {
    errors.status = "Please select a valid status.";
  }

  return errors;
}

function getInitialFormState(editingProduct) {
  if (!editingProduct) {
    return INITIAL_FORM_STATE;
  }

  return {
    name: editingProduct.name,
    category: editingProduct.category,
    price: String(editingProduct.price),
    stock: String(editingProduct.stock),
    status: editingProduct.status,
  };
}

export default function ProductForm({
  isOpen,
  onClose,
  onSubmit,
  editingProduct,
}) {
  const isEditMode = Boolean(editingProduct);
  const [formData, setFormData] = useState(() =>
    getInitialFormState(editingProduct)
  );
  const [errors, setErrors] = useState({});
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      nameInputRef.current?.focus();
    }, 10);

    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit(formData);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-form-title"
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-4">
          <div>
            <h2
              id="product-form-title"
              className="text-lg font-semibold text-[#0F172A]"
            >
              {isEditMode ? "Edit Product" : "Add New Product"}
            </h2>
            <p className="mt-0.5 text-xs text-[#64748B]">
              {isEditMode
                ? "Update the product information below."
                : "Fill in the details to add a product to your catalog."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product form"
            className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4 px-6 py-5">
          {/* Product Name */}
          <div>
            <label
              htmlFor="product-name"
              className="block text-sm font-medium text-[#0F172A]"
            >
              Product Name <span className="text-[#DC2626]">*</span>
            </label>
            <input
              ref={nameInputRef}
              id="product-name"
              type="text"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="e.g. Wireless Mouse"
              aria-invalid={Boolean(errors.name)}
              className={`mt-1.5 w-full rounded-lg border px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:ring-2 ${
                errors.name
                  ? "border-[#DC2626] focus:border-[#DC2626] focus:ring-red-500/20"
                  : "border-[#E2E8F0] focus:border-[#4F46E5] focus:ring-[#4F46E5]/20"
              }`}
            />
            {errors.name && (
              <p className="mt-1 text-xs font-medium text-[#DC2626]">
                {errors.name}
              </p>
            )}
          </div>

          {/* Category */}
          <div>
            <label
              htmlFor="product-category"
              className="block text-sm font-medium text-[#0F172A]"
            >
              Category <span className="text-[#DC2626]">*</span>
            </label>
            <select
              id="product-category"
              value={formData.category}
              onChange={(e) => handleChange("category", e.target.value)}
              aria-invalid={Boolean(errors.category)}
              className={`mt-1.5 w-full rounded-lg border bg-white px-3 py-2 text-sm text-[#0F172A] focus:outline-none focus:ring-2 ${
                errors.category
                  ? "border-[#DC2626] focus:border-[#DC2626] focus:ring-red-500/20"
                  : "border-[#E2E8F0] focus:border-[#4F46E5] focus:ring-[#4F46E5]/20"
              }`}
            >
              {PRODUCT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="mt-1 text-xs font-medium text-[#DC2626]">
                {errors.category}
              </p>
            )}
          </div>

          {/* Price & Stock Quantity */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="product-price"
                className="block text-sm font-medium text-[#0F172A]"
              >
                Price (INR) <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="product-price"
                type="number"
                min="0"
                step="any"
                value={formData.price}
                onChange={(e) => handleChange("price", e.target.value)}
                placeholder="0"
                aria-invalid={Boolean(errors.price)}
                className={`mt-1.5 w-full rounded-lg border px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:ring-2 ${
                  errors.price
                    ? "border-[#DC2626] focus:border-[#DC2626] focus:ring-red-500/20"
                    : "border-[#E2E8F0] focus:border-[#4F46E5] focus:ring-[#4F46E5]/20"
                }`}
              />
              {errors.price && (
                <p className="mt-1 text-xs font-medium text-[#DC2626]">
                  {errors.price}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="product-stock"
                className="block text-sm font-medium text-[#0F172A]"
              >
                Stock Quantity <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="product-stock"
                type="number"
                min="0"
                step="1"
                value={formData.stock}
                onChange={(e) => handleChange("stock", e.target.value)}
                placeholder="0"
                aria-invalid={Boolean(errors.stock)}
                className={`mt-1.5 w-full rounded-lg border px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:ring-2 ${
                  errors.stock
                    ? "border-[#DC2626] focus:border-[#DC2626] focus:ring-red-500/20"
                    : "border-[#E2E8F0] focus:border-[#4F46E5] focus:ring-[#4F46E5]/20"
                }`}
              />
              {errors.stock && (
                <p className="mt-1 text-xs font-medium text-[#DC2626]">
                  {errors.stock}
                </p>
              )}
            </div>
          </div>

          {/* Status */}
          <div>
            <label
              htmlFor="product-status"
              className="block text-sm font-medium text-[#0F172A]"
            >
              Status <span className="text-[#DC2626]">*</span>
            </label>
            <select
              id="product-status"
              value={formData.status}
              onChange={(e) => handleChange("status", e.target.value)}
              aria-invalid={Boolean(errors.status)}
              className={`mt-1.5 w-full rounded-lg border bg-white px-3 py-2 text-sm text-[#0F172A] focus:outline-none focus:ring-2 ${
                errors.status
                  ? "border-[#DC2626] focus:border-[#DC2626] focus:ring-red-500/20"
                  : "border-[#E2E8F0] focus:border-[#4F46E5] focus:ring-[#4F46E5]/20"
              }`}
            >
              {PRODUCT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            {errors.status && (
              <p className="mt-1 text-xs font-medium text-[#DC2626]">
                {errors.status}
              </p>
            )}
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-2.5 border-t border-[#E2E8F0] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
            >
              {isEditMode ? "Save Changes" : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
