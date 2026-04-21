import React, { useState, useEffect } from "react";
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../../context/CartContext';

const ProductsComponent = ({ products }) => {
    const { addToCart } = useCart();
    const [items, setItems] = useState(products || []);
    const [searchQuery, setSearchQuery] = useState("");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        setItems(products);
    }, [products]);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                const res = await fetch(`/api/products/${id}`, {
                    method: 'DELETE',
                });

                if (res.ok) {
                    setItems((prevItems) => prevItems.filter(item => (item._id || item.id) !== id));
                    alert("Product deleted successfully");
                } else {
                    alert("Failed to delete from server");
                }
            } catch (error) {
                console.error("Delete failed:", error);
            }
        }
    };

    const handleFilter = async (category) => {
        if (!category || category === "all") {
            setItems(products);
            return;
        }

        try {
            const res = await fetch(`/api/products?category=${category}`);
            const data = await res.json();
            if (Array.isArray(data)) {
                setItems(data);
            }
        } catch (error) {
            console.error("Filtering failed:", error);
        }
    };

    const filteredItems = (items || []).filter(item =>
        item.title?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (!mounted) {
        return null;
    }

    return (
        <div className="container py-5">
            <div className="row mb-5 align-items-center bg-light p-4 rounded-pill shadow-sm">
                <div className="col-lg-4">
                    <h2 className="fw-bold text-uppercase mb-0 text-primary">
                        Our Collection
                    </h2>
                </div>

                <div className="col-lg-8">
                    <div className="d-flex gap-3 mt-3 mt-lg-0">
                        <input
                            type="text"
                            className="form-control rounded-pill shadow-none"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />

                        <select
                            className="form-select rounded-pill w-50 shadow-none"
                            onChange={(e) => handleFilter(e.target.value)}
                            defaultValue="all"
                        >
                            <option value="all">All Categories</option>
                            <option value="beauty">Beauty</option>
                            <option value="fragrances">Fragrances</option>
                            <option value="furniture">Furniture</option>
                            <option value="groceries">Groceries</option>
                        </select>

                        <Link href="/products/addform" className="btn btn-primary rounded-pill px-4 shadow-sm">
                            + Add_New
                        </Link>
                    </div>
                </div>
            </div>

            <div className="row g-4">
                {filteredItems.length > 0 ? (
                    filteredItems.map((p) => (
                        <div key={p._id || p.id} className="col-md-6 col-lg-4 col-xl-3">
                            <div className="card h-100 shadow-sm border-0 transition-hover rounded-4 overflow-hidden">
                                <div className="position-relative bg-white" style={{ height: '220px' }}>
                                    <Image
                                        src={p.thumbnail || "https://dummyjson.com/image/i/products/default.jpg"}
                                        alt={p.title}
                                        fill
                                        className="p-3"
                                        style={{ objectFit: 'contain' }}
                                        priority={true} unoptimized
                                    />
                                    <div className="position-absolute top-0 end-0 p-2">
                                        <span className="badge bg-dark rounded-pill">${p.price}</span>
                                    </div>
                                </div>

                                <div className="card-body d-flex flex-column p-4 bg-light">
                                    <span className="text-uppercase text-primary fw-bold small mb-1">{p.category}</span>
                                    <h5 className="card-title fw-bold text-dark mb-2 text-truncate">{p.title}</h5>

                                    <div className="d-flex gap-2 mt-auto pt-3">
                                        <Link href={`/products/${p._id || p.id}`} className="btn btn-dark flex-grow-1 rounded-pill btn-sm fw-bold">
                                            Details
                                        </Link>
                                        <button
                                            onClick={() => addToCart(p)}
                                            className="btn btn-success flex-grow-1 rounded-pill btn-sm fw-bold">
                                            Add to Cart
                                        </button>
                                        <button
                                            onClick={() => handleDelete(p._id || p.id)}
                                            className="btn btn-outline-danger rounded-circle btn-sm"
                                        >
                                            🗑️
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-12 text-center py-5">
                        <h3 className="text-muted">No products found...</h3>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductsComponent;