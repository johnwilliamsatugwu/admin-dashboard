import { useEffect, useState } from "react";

function EditProductForm({ product, onSave }) {
    const [name, setName] = useState(product.name);
    const [category, setCategory] = useState(product.category);
    const [price, setPrice] = useState(product.price);
    const [stock, setStock] = useState(product.stock);
    const [status, setStatus] = useState(product.status);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        setName(product.name);
        setCategory(product.category);
        setPrice(product.price);
        setStock(product.stock);
        setStatus(product.status);
        setErrors({});
    }, [product]);

    function clearError(field) {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: "",
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        const newErrors = {};

        if (!name.trim()) {
            newErrors.name = "Product name is required";
        }

        if (!category.trim()) {
            newErrors.category = "Category is required";
        }

        if (Number(price) <= 0) {
            newErrors.price = "Price must be greater than 0";
        }

        if (Number(stock) <= 0) {
            newErrors.stock = "Stock must be greater than 0";
        }

        if (!status.trim()) {
            newErrors.status = "Status is required";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        const updatedProduct = {
            id: product.id,
            name: name.trim(),
            category: category.trim(),
            price: Number(price),
            stock: Number(stock),
            status,
        };

        onSave(updatedProduct);
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="mt-3 rounded-xl bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-xl font-bold">
                    Edit Product
                </h2>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {/* Product Name */}
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Product Name
                        </label>

                        <input
                            type="text"
                            value={name}
                            onChange={(e) => {
                                setName(e.target.value);
                                clearError("name");
                            }}
                            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {errors.name && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    {/* Category */}
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Category
                        </label>

                        <input
                            type="text"
                            value={category}
                            onChange={(e) => {
                                setCategory(e.target.value);
                                clearError("category");
                            }}
                            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {errors.category && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.category}
                            </p>
                        )}
                    </div>

                    {/* Price */}
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Price
                        </label>

                        <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={price}
                            onChange={(e) => {
                                setPrice(e.target.value);
                                clearError("price");
                            }}
                            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {errors.price && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.price}
                            </p>
                        )}
                    </div>

                    {/* Stock */}
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Stock
                        </label>

                        <input
                            type="number"
                            min="0"
                            step="1"
                            value={stock}
                            onChange={(e) => {
                                setStock(e.target.value);
                                clearError("stock");
                            }}
                            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {errors.stock && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.stock}
                            </p>
                        )}
                    </div>

                    {/* Status */}
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Status
                        </label>

                        <select
                            value={status}
                            onChange={(e) => {
                                setStatus(e.target.value);
                                clearError("status");
                            }}
                            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="Active">Active</option>
                            <option value="Low Stock">Low Stock</option>
                            <option value="Out of Stock">
                                Out of Stock
                            </option>
                        </select>

                        {errors.status && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.status}
                            </p>
                        )}
                    </div>
                </div>

                <button
                    type="submit"
                    className="mt-5 rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
                >
                    Save Changes
                </button>
            </div>
        </form>
    );
}

export default EditProductForm;