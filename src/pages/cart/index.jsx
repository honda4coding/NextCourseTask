import React, { useState, useEffect } from "react";
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../../context/CartContext';

const CartPage = () => {
    const { cartItems, removeFromCart, addToCart, cartTotal, clearCart } = useCart();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="container py-5">
            <div className="d-flex justify-content-between align-items-center mb-5 bg-light p-4 rounded-pill shadow-sm">
                <h2 className="fw-bold text-uppercase mb-0 text-primary">Shopping Cart</h2>
                <Link href="/products" className="btn btn-outline-primary rounded-pill px-4">
                    Continue Shopping
                </Link>
            </div>

            {cartItems.length > 0 ? (
                <div className="row g-4">
                    <div className="col-lg-8">
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-primary text-white">
                                        <tr>
                                            <th className="ps-4 py-3">Product</th>
                                            <th>Price</th>
                                            <th>Quantity</th>
                                            <th>Total</th>
                                            <th className="text-center">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {cartItems.map((item) => (
                                            <tr key={item._id || item.id}>
                                                <td className="ps-4 py-3">
                                                    <div className="d-flex align-items-center gap-3">
                                                        <div className="position-relative bg-white rounded-3 shadow-sm" style={{ width: '60px', height: '60px' }}>
                                                            <Image
                                                                src={item.thumbnail || "https://dummyjson.com/image/i/products/default.jpg"}
                                                                alt={item.title}
                                                                fill
                                                                style={{ objectFit: 'contain' }}
                                                                className="p-1"
                                                                unoptimized
                                                            />
                                                        </div>
                                                        <div>
                                                            <h6 className="mb-0 fw-bold">{item.title}</h6>
                                                            <small className="text-muted">{item.category}</small>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="fw-bold">${item.price}</td>
                                                <td>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <span className="badge bg-light text-dark border px-3 py-2 rounded-pill">
                                                            {item.quantity}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="fw-bold text-primary">
                                                    ${(item.price * item.quantity).toFixed(2)}
                                                </td>
                                                <td className="text-center">
                                                    <button 
                                                        onClick={() => removeFromCart(item._id || item.id)}
                                                        className="btn btn-outline-danger btn-sm rounded-circle"
                                                    >
                                                        🗑️
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <div className="card border-0 shadow-sm rounded-4 p-4 bg-light">
                            <h4 className="fw-bold mb-4">Order Summary</h4>
                            <div className="d-flex justify-content-between mb-3">
                                <span>Subtotal:</span>
                                <span className="fw-bold">${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span>Shipping:</span>
                                <span className="text-success fw-bold">FREE</span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between mb-4">
                                <span className="h5 mb-0">Total:</span>
                                <span className="h5 mb-0 text-primary fw-bold">${cartTotal.toFixed(2)}</span>
                            </div>
                            <button className="btn btn-primary w-100 rounded-pill py-3 fw-bold shadow-sm mb-3">
                                Proceed to Checkout
                            </button>
                            <button 
                                onClick={clearCart}
                                className="btn btn-outline-secondary w-100 rounded-pill py-2 btn-sm"
                            >
                                Clear Cart
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="text-center py-5 bg-light rounded-4 shadow-sm">
                    <div className="display-1 mb-4">🛒</div>
                    <h3 className="text-muted">Your cart is empty</h3>
                    <p className="mb-4">Looks like you haven't added anything to your cart yet.</p>
                    <Link href="/products" className="btn btn-primary rounded-pill px-5 py-2 fw-bold shadow-sm">
                        Go to Products
                    </Link>
                </div>
            )}
        </div>
    );
};

export default CartPage;