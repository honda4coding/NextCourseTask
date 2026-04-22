'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const ProductsComponent = ({ products }) => {
    const [items, setItems] = useState(products || []);
    const [searchQuery, setSearchQuery] = useState("");
    const [deleting, setDeleting] = useState(null);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this product?")) {
            return;
        }

        setDeleting(id);
        try {
            const res = await fetch(`http://localhost:4000/products/${id}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                setItems(items.filter(item => item.id !== id));
                alert('Product deleted successfully!');
            } else {
                alert('Failed to delete product');
            }
        } catch (error) {
            console.error("Delete failed:", error);
            alert('Error deleting product');
        } finally {
            setDeleting(null);
        }
    };

    const handleFilter = async (category) => {
        let url = "http://localhost:4000/products";
        if (category !== "all") {
            url += `?category=${category}`;
        }

        try {
            const res = await fetch(url);
            if (res.ok) {
                const data = await res.json();
                setItems(data);
            }
        } catch (error) {
            console.error("Filtering failed:", error);
            alert('Failed to filter products');
        }
    };

    const filteredItems = items.filter(item =>
        item.title?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="container py-5">
            <div className="row mb-5 align-items-center">
                <div className="col-lg-4">
                    <h2 className="fw-bold text-uppercase border-start border-4 border-primary ps-3 mb-0">
                        Our Collection
                    </h2>
                </div>

                <div className="col-lg-8">
                    <div className="d-flex gap-3 mt-3 mt-lg-0 flex-wrap">
                        <input
                            type="text"
                            className="form-control rounded-pill shadow-sm grow"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />

                        <select
                            className="form-select rounded-pill shadow-sm"
                            onChange={(e) => handleFilter(e.target.value)}
                            style={{ maxWidth: '200px' }}
                        >
                            <option value="all">All Categories</option>
                            <option value="beauty">Beauty</option>
                            <option value="fragrances">Fragrances</option>
                            <option value="furniture">Furniture</option>
                            <option value="groceries">Groceries</option>
                        </select>

                        <Link href="/products/addform" className="btn btn-primary rounded-pill px-4 shadow-sm fw-bold">
                            ➕ Add New
                        </Link>
                    </div>
                </div>
            </div>

            <div className="row g-4">
                {filteredItems.length > 0 ? (
                    filteredItems.map((p, index) => (
                        <div key={p.id} className="col-md-6 col-lg-4 col-xl-3">
                            <div className="card h-100 shadow-sm border-0 transition-hover rounded-4 overflow-hidden">
                                <div className="position-relative bg-light" style={{ height: '250px' }}>
                                    <Image
                                        src={p.thumbnail || p.image || "https://placehold.co/400x400"}
                                        alt={p.title}
                                        fill
                                        priority={index < 4}
                                        className="p-3"
                                        style={{ objectFit: 'contain' }}
                                        sizes="(max-width: 768px) 100vw, 25vw"
                                    />
                                    <div className="position-absolute top-0 inset-e-0 p-2">
                                        <span className="badge bg-dark rounded-pill shadow-sm">${p.price}</span>
                                    </div>
                                </div>

                                <div className="card-body d-flex flex-column p-4">
                                    <span className="text-uppercase text-primary fw-bold mb-1" style={{ fontSize: '0.75rem' }}>
                                        {p.category}
                                    </span>
                                    <h5 className="card-title fw-bold text-dark mb-2 text-truncate">
                                        {p.title}
                                    </h5>
                                    <p className="card-text text-muted small mb-4 grow" style={{ height: '3rem', overflow: 'hidden' }}>
                                        {p.description}
                                    </p>

                                    <div className="d-flex gap-2">
                                        <Link href={`/products/${p.id}`} className="btn btn-outline-dark grow fw-bold rounded-pill">
                                            📄 Details
                                        </Link>
                                        <Link href={`/products/edit/${p.id}`} className="btn btn-outline-primary rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }} title="Edit">
                                            ✏️
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(p.id)}
                                            disabled={deleting === p.id}
                                            className="btn btn-outline-danger rounded-circle p-2 d-flex align-items-center justify-content-center"
                                            style={{ width: '40px', height: '40px' }}
                                            title="Delete"
                                        >
                                            {deleting === p.id ? '⏳' : '🗑️'}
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