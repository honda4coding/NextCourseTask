import React, { useState, useEffect } from "react";
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../../context/CartContext';
import { useSession } from "next-auth/react";

const ProductsComponent = ({ products }) => {
    const { addToCart } = useCart();
    const { data: session } = useSession();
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

    const displayedItems = !session ? filteredItems.slice(0, 4) : filteredItems;

    if (!mounted) return null;

    return (
        <div className="container py-5">
            <div className="row mb-5 g-3 align-items-center bg-white p-4 rounded-4 shadow-sm border border-light">
                <div className="col-lg-4">
                    <h2 className="fw-bold text-uppercase mb-0 text-primary h3">
                        Our <span className="text-dark">Collection</span>
                    </h2>
                    <p className="text-muted small mb-0">Total found: {filteredItems.length} products</p>
                </div>

                <div className="col-lg-8">
                    <div className="row g-2 justify-content-lg-end">
                        <div className="col-md-5">
                            <input
                                type="text"
                                className="form-control rounded-pill border-light bg-light shadow-none"
                                placeholder="🔍 Search products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="col-md-4">
                            <select
                                className="form-select rounded-pill border-light bg-light shadow-none"
                                onChange={(e) => handleFilter(e.target.value)}
                                defaultValue="all"
                            >
                                <option value="all">All Categories</option>
                                <option value="beauty">Beauty</option>
                                <option value="fragrances">Fragrances</option>
                                <option value="furniture">Furniture</option>
                                <option value="groceries">Groceries</option>
                            </select>
                        </div>
                        {session && (
                            <div className="col-md-3">
                                <Link href="/products/addform" className="btn btn-primary rounded-pill w-100 shadow-sm fw-bold">
                                    + Add New
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="row g-4">
                {displayedItems.length > 0 ? (
                    displayedItems.map((p) => (
                        <div key={p._id || p.id} className="col-md-6 col-lg-4 col-xl-3">
                            <div className="card h-100 shadow-sm border-0 transition-hover rounded-4 overflow-hidden bg-white">
                                <div className="position-relative bg-light" style={{ height: '220px' }}>
                                    <Image
                                        src={p.thumbnail || "https://dummyjson.com/image/i/products/default.jpg"}
                                        alt={p.title}
                                        fill
                                        className="p-3"
                                        style={{ objectFit: 'contain' }}
                                        priority={true} 
                                        unoptimized
                                    />
                                    <div className="position-absolute top-0 end-0 p-2">
                                        <span className="badge bg-dark rounded-pill px-3 py-2 shadow-sm">${p.price}</span>
                                    </div>
                                </div>

                                <div className="card-body d-flex flex-column p-4">
                                    <div className="mb-2">
                                        <span className="text-uppercase text-primary fw-bold" style={{ fontSize: '0.7rem', letterSpacing: '1px' }}>
                                            {p.category}
                                        </span>
                                        <h5 className="card-title fw-bold text-dark mt-1 text-truncate" title={p.title}>
                                            {p.title}
                                        </h5>
                                    </div>

                                    <div className="d-flex gap-2 mt-auto pt-3">
                                        <Link 
                                            href={`/products/${p._id || p.id}`} 
                                            className="btn btn-outline-dark flex-grow-1 rounded-pill btn-sm fw-bold"
                                        >
                                            Details
                                        </Link>
                                        
                                        <button
                                            onClick={() => addToCart(p)}
                                            className="btn btn-primary flex-grow-1 rounded-pill btn-sm fw-bold shadow-sm"
                                        >
                                            Buy
                                        </button>

                                        {session && (
                                            <button
                                                onClick={() => handleDelete(p._id || p.id)}
                                                className="btn btn-outline-danger rounded-circle btn-sm d-flex align-items-center justify-content-center"
                                                style={{ width: '32px', height: '32px' }}
                                                title="Delete Product"
                                            >
                                                🗑️
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-12 text-center py-5">
                        <div className="display-1 text-light mb-3">empty</div>
                        <h3 className="text-muted fw-light">No products matches your search...</h3>
                    </div>
                )}
            </div>

            {!session && filteredItems.length > 4 && (
                <div className="text-center mt-5 p-5 rounded-4 bg-soft-primary border border-primary border-opacity-10">
                    <p className="text-muted mb-3">You are viewing 4 of {filteredItems.length} products.</p>
                    <Link href="/api/auth/signin" className="btn btn-primary rounded-pill px-5 fw-bold shadow">
                        Sign In to See Full Collection
                    </Link>
                </div>
            )}
        </div>
    );
};

export default ProductsComponent;