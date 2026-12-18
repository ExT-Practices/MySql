import { useEffect, useState } from "react";
import axios from "axios";
import "./Product.css";

function Product() {
    const [products, setProducts] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        price: "",
        description: "",
        image: null,
    });

    const fetchProducts = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5000/api/products"
            );

            setProducts(response.data.products);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleChange = (e) => {
        const { name, value, files } = e.target;

        setFormData({
            ...formData,
            [name]: files ? files[0] : value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = new FormData();

            data.append("name", formData.name);
            data.append("price", formData.price);
            data.append("description", formData.description);

            if (formData.image) {
                data.append("image", formData.image);
            }

            if (editingId) {
                await axios.put(
                    `http://localhost:5000/api/products/${editingId}`,
                    data
                );
            } else {
                await axios.post(
                    "http://localhost:5000/api/products/create",
                    data
                );
            }

            setFormData({
                name: "",
                price: "",
                description: "",
                image: null,
            });

            setEditingId(null);

            fetchProducts();

        } catch (error) {
            console.error("Error saving product:", error);
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await axios.delete(
                `http://localhost:5000/api/products/${id}`
            );

            fetchProducts();
        } catch (error) {
            console.error("Error deleting product:", error);
        }
    };

    const handleEdit = (product) => {
        setEditingId(product.id);

        setFormData({
            name: product.name,
            price: product.price,
            description: product.description,
            image: null,
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <div className="product-page">

            {/* Header */}
            <header className="product-header">
                <div className="product-header-inner">
                    <p className="header-label">Admin Dashboard</p>

                    <h1>Product Management</h1>

                    <p className="header-description">
                        Create, manage and organize your products.
                    </p>
                </div>
            </header>

            <main className="product-main">

                {/* Statistics */}
                <div className="stats-grid">

                    <div className="stat-card">
                        <div className="stat-icon">📦</div>

                        <div className="stat-content">
                            <p>Total Products</p>
                            <h3>{products.length}</h3>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon">🖼️</div>

                        <div className="stat-content">
                            <p>With Images</p>
                            <h3>
                                {
                                    products.filter(
                                        (product) => product.image
                                    ).length
                                }
                            </h3>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon">✓</div>

                        <div className="stat-content">
                            <p>Status</p>
                            <h3>Active</h3>
                        </div>
                    </div>

                </div>

                {/* Add Product */}
                <section>

                    <div className="section-heading">
                        <h2>
                            {editingId ? "Edit Product" : "Add New Product"}
                        </h2>
                        <p>
                            {editingId
                                ? "Update the product information below."
                                : "Enter the product information and upload an image."}
                        </p>
                    </div>

                    <div className="form-card">

                        <form onSubmit={handleSubmit}>

                            <div className="form-grid">

                                {/* Name */}
                                <div className="form-group">
                                    <label>Product Name</label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter product name"
                                        className="form-input"
                                        required
                                    />
                                </div>

                                {/* Price */}
                                <div className="form-group">
                                    <label>Price</label>

                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        placeholder="Enter product price"
                                        className="form-input"
                                        required
                                    />
                                </div>

                                {/* Description */}
                                <div className="form-group full-width">
                                    <label>Description</label>

                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        placeholder="Write a short product description..."
                                        className="form-textarea"
                                        required
                                    />
                                </div>

                                {/* Image */}
                                <div className="form-group full-width">
                                    <label>Product Image</label>

                                    <label className="upload-box">

                                        <input
                                            type="file"
                                            name="image"
                                            accept="image/*"
                                            onChange={handleChange}
                                            hidden
                                            required={!editingId}
                                        />

                                        <div className="upload-content">

                                            <div className="upload-icon">
                                                📷
                                            </div>

                                            <p className="upload-title">
                                                {formData.image
                                                    ? "Image selected"
                                                    : "Choose product image"}
                                            </p>

                                            <p className="upload-name">
                                                {formData.image
                                                    ? formData.image.name
                                                    : "Click to browse your files"}
                                            </p>

                                        </div>

                                    </label>
                                </div>

                            </div>

                            <div className="form-actions">
                                <button
                                    type="submit"
                                    className="add-button"
                                >
                                    {editingId ? "Update Product" : "+ Add Product"}
                                </button>
                            </div>

                        </form>

                    </div>

                </section>

                {/* Products */}
                <section>

                    <div className="products-heading">

                        <div className="section-heading">
                            <h2>Products</h2>

                            <p>
                                All products currently available in the system.
                            </p>
                        </div>

                        <span className="product-count">
                            {products.length} Product
                            {products.length !== 1 ? "s" : ""}
                        </span>

                    </div>

                    {products.length === 0 ? (
                        <div className="empty-state">

                            <div className="empty-icon">
                                📦
                            </div>

                            <h3>No products available</h3>

                            <p>
                                Add your first product using the form above.
                            </p>

                        </div>
                    ) : (
                        <div className="product-grid">

                            {products.map((product) => (
                                <div
                                    key={product.id}
                                    className="product-card"
                                >

                                    {product.image && (
                                        <div className="product-image-wrapper">

                                            <img
                                                src={`http://localhost:5000/uploads/${product.image}`}
                                                alt={product.name}
                                                className="product-image"
                                            />

                                        </div>
                                    )}

                                    <div className="product-details">

                                        <div className="product-top">

                                            <h3 className="product-name">
                                                {product.name}
                                            </h3>

                                            <span className="product-price">
                                                ₹{product.price}
                                            </span>

                                        </div>

                                        <p className="product-description">
                                            {product.description}
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() => handleEdit(product)}
                                            className="edit-button"
                                        >
                                            Edit Product
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleDelete(product.id)}
                                            className="delete-button"
                                        >
                                            Delete Product
                                        </button>

                                    </div>

                                </div>
                            ))}

                        </div>
                    )}

                </section>

            </main>

        </div>
    );
}

export default Product;