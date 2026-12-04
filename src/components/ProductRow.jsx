function ProductRow({ product, onEdit, onDelete }) {
    return (
        <tr className="transition-colors duration-200 hover:bg-gray-50">
            {/* Product Name */}
            <td className="whitespace-nowrap px-6 py-4">
                <span className="font-medium text-gray-900">
                    {product.name}
                </span>
            </td>

            {/* Category */}
            <td className="whitespace-nowrap px-6 py-4 text-gray-600">
                {product.category}
            </td>

            {/* Price */}
            <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900">
                ${product.price.toFixed(2)}
            </td>

            {/* Stock */}
            <td className="whitespace-nowrap px-6 py-4">
                <span
                    className={
                        product.stock < 10
                            ? "font-semibold text-orange-600"
                            : "text-gray-700"
                    }
                >
                    {product.stock}
                </span>
            </td>

            {/* Status */}
            <td className="whitespace-nowrap px-6 py-4">
                <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                        product.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : product.status === "Low Stock"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-red-100 text-red-700"
                    }`}
                >
                    {product.status}
                </span>
            </td>

            {/* Actions */}
            <td className="whitespace-nowrap px-6 py-4">
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => onEdit(product)}
                        className="rounded-md border border-blue-200 px-3 py-1.5 text-sm font-medium text-blue-600 transition-colors duration-200 hover:bg-blue-50"
                    >
                        Edit
                    </button>

                    <button
                        onClick={() => onDelete(product.id)}
                        className="rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 transition-colors duration-200 hover:bg-red-50"
                    >
                        Delete
                    </button>
                </div>
            </td>
        </tr>
    );
}

export default ProductRow;