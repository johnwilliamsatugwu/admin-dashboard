import { useEffect, useState } from "react";
import axios from "axios";

import StatsCard from "../components/StatsCard";
import ProductTable from "../components/ProductTable";
import EditProductForm from "../components/EditProductForm";
import AddProductForm from "../components/addProductForm";

function Dashboard() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("ALL");
    const [productToDelete, setProductToDelete] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, selectedCategory]);

    useEffect(() => {
        const savedProducts = localStorage.getItem("adminProducts");

        if (savedProducts) {
            setProducts(JSON.parse(savedProducts));
            setLoading(false);
            return;
        }

        axios
            .get("https://dummyjson.com/products")
            .then((response) => {
                const formattedProducts = response.data.products.map(
                    (product) => ({
                        id: product.id,
                        name: product.title,
                        category: product.category,
                        price: product.price,
                        stock: product.stock,
                        status: product.availabilityStatus,
                    })
                );

                setProducts(formattedProducts);
                setLoading(false);
            })
            .catch((error) => {
                console.error("API ERROR:", error);
                setError("Failed to load products");
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        if (!loading) {
            localStorage.setItem(
                "adminProducts",
                JSON.stringify(products)
            );
        }
    }, [products, loading]);

    const categories = [
        "ALL",
        ...new Set(products.map((product) => product.category)),
    ];

    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesCategory =
            selectedCategory === "ALL" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    const productsPerPage = 10;

    const totalPages = Math.ceil(
        filteredProducts.length / productsPerPage
    );

    const startIndex = (currentPage - 1) * productsPerPage;

    const currentProducts = filteredProducts.slice(
        startIndex,
        startIndex + productsPerPage
    );

    const pageNumbers = Array.from(
        { length: totalPages },
        (_, index) => index + 1
    );

    useEffect(() => {
        if (totalPages > 0 && currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const totalStock = products.reduce(
        (sum, product) => sum + Number(product.stock),
        0
    );

    const totalRevenue = products.reduce(
        (sum, product) =>
            sum + Number(product.price) * Number(product.stock),
        0
    );

    const formattedRevenue = totalRevenue.toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
    });

    const cards = [
        {
            id: 1,
            title: "Products",
            value: products.length,
            icon: "📦",
        },
        {
            id: 2,
            title: "Orders",
            value: 98,
            icon: "🛒",
        },
        {
            id: 3,
            title: "Inventory Value",
            value: formattedRevenue,
            icon: "💰",
        },
        {
            id: 4,
            title: "Total Stock",
            value: totalStock,
            icon: "📊",
        },
    ];

    function handleDeleteRequest(id) {
        const product = products.find((product) => product.id === id);
        setProductToDelete(product);
    }

    function handleRemove(id) {
        const updatedProducts = products.filter(
            (product) => product.id !== id
        );

        setProducts(updatedProducts);
        setProductToDelete(null);
    }

    function handleEdit(product) {
        setSelectedProduct(product);
    }

    function handleSaveEdit(updatedProduct) {
        setProducts((prevProducts) =>
            prevProducts.map((product) =>
                product.id === updatedProduct.id
                    ? updatedProduct
                    : product
            )
        );

        setSelectedProduct(null);
    }

    function handleAddProduct(newProduct) {
        setProducts((prevProducts) => [
            ...prevProducts,
            newProduct,
        ]);
    }

    return (
        <>
            <h1 className="px-6 pt-6 text-3xl font-bold">
                Admin Dashboard
            </h1>

            <div className="grid grid-cols-1 gap-6 bg-gray-100 p-6 md:grid-cols-2 lg:grid-cols-4">
                {cards.map((stat) => (
                    <StatsCard
                        key={stat.id}
                        title={stat.title}
                        value={stat.value}
                        icon={stat.icon}
                    />
                ))}
            </div>

            <div className="mt-8 px-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900">
                            Products
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Manage your products and inventory
                        </p>
                    </div>

                    <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={(e) =>
                                setSearchTerm(e.target.value)
                            }
                            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-gray-400 focus:ring-2 focus:ring-gray-300 sm:w-64"
                        />

                        <select
                            value={selectedCategory}
                            onChange={(e) =>
                                setSelectedCategory(e.target.value)
                            }
                            className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-gray-400 focus:ring-2 focus:ring-gray-300"
                        >
                            {categories.map((category) => (
                                <option
                                    key={category}
                                    value={category}
                                >
                                    {category}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            <div className="mt-8 overflow-x-auto px-6">
                {loading && (
                    <p className="py-6 text-center">
                        Loading products...
                    </p>
                )}

                {error && (
                    <p className="py-6 text-center text-red-500">
                        {error}
                    </p>
                )}

                {!loading && !error && (
                    <>
                        {currentProducts.length === 0 ? (
                            <p className="py-6 text-center text-gray-500">
                                No products found.
                            </p>
                        ) : (
                            <ProductTable
                                products={currentProducts}
                                onEdit={handleEdit}
                                onDelete={handleDeleteRequest}
                            />
                        )}
                    </>
                )}

                {productToDelete && (
                    <div className="mt-6 flex flex-col items-center justify-center gap-3 rounded-xl bg-white p-6 shadow-md">
                        <p className="mb-4 text-center text-gray-700">
                            Are you sure you want to delete{" "}
                            <strong>{productToDelete.name}</strong>?
                        </p>

                        <div className="flex gap-3">
                            <button
                                onClick={() =>
                                    handleRemove(productToDelete.id)
                                }
                                className="rounded-md bg-red-700 px-4 py-2 text-white hover:bg-red-800"
                            >
                                Yes, Delete
                            </button>

                            <button
                                onClick={() =>
                                    setProductToDelete(null)
                                }
                                className="rounded-md bg-gray-700 px-4 py-2 text-white hover:bg-gray-800"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}

                {totalPages > 0 && (
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                        <button
                            onClick={() =>
                                setCurrentPage((prev) => prev - 1)
                            }
                            disabled={currentPage === 1}
                            className="rounded-md bg-gray-800 px-4 py-2 text-white disabled:opacity-50"
                        >
                            Previous
                        </button>

                        {pageNumbers.map((pageNumber) => (
                            <button
                                key={pageNumber}
                                onClick={() =>
                                    setCurrentPage(pageNumber)
                                }
                                className={`rounded-md border px-3 py-2 ${
                                    currentPage === pageNumber
                                        ? "bg-gray-800 text-white"
                                        : "bg-white text-gray-800"
                                }`}
                            >
                                {pageNumber}
                            </button>
                        ))}

                        <span className="text-gray-600">
                            Page {currentPage} of {totalPages}
                        </span>

                        <button
                            onClick={() =>
                                setCurrentPage((prev) => prev + 1)
                            }
                            disabled={currentPage >= totalPages}
                            className="rounded-md bg-gray-800 px-4 py-2 text-white disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>

            <div className="mt-8 bg-gray-100 px-6">
                {selectedProduct && (
                    <EditProductForm
                        product={selectedProduct}
                        onSave={handleSaveEdit}
                    />
                )}
            </div>

            <div className="mt-8 bg-gray-100 px-6">
                <AddProductForm onAdd={handleAddProduct} />
            </div>
        </>
    );
}

export default Dashboard;