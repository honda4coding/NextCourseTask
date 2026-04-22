import React, { useState, useEffect } from "react";
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../../context/CartContext';
import { useSession } from "next-auth/react"; // ضيفنا الـ session عشان نعرف مين اللي بيشتري

const CartPage = () => {
    const { cartItems, removeFromCart, addToCart, cartTotal, clearCart } = useCart();
    const { data: session } = useSession(); 
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const handleDecrement = (item) => {
   
    };

    return (
        <div className="container py-5" style={{ minHeight: '80vh' }}>
            <div className="d-flex justify-content-between align-items-center mb-5 bg-white p-4 rounded-4 shadow-sm border-start border-primary border-5">
                <div>
                    <h2 className="fw-bold text-uppercase mb-0 text-dark">
                        My Shopping <span className="text-primary">Cart</span>
                    </h2>
                    {session && (
                        <p className="text-muted mb-0 mt-1">
                            Welcome back, <span className="fw-bold">{session.user.name}</span>! Ready to checkout?
                        </p>
                    )}
                </div>
                <Link href="/products" className="btn btn-outline-primary rounded-pill px-4 fw-bold transition-hover">
                    ← Back to Shop
                </Link>
            </div>

            {cartItems.length > 0 ? (
                <div className="row g-4">
                    <div className="col-lg-8">
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div className="table-responsive">
                                <table className="table table-borderless align-middle mb-0">
                                    <thead className="bg-light border-bottom">
                                        <tr>
                                            <th className="ps-4 py-3 text-muted text-uppercase small">Product</th>
                                            <th className="py-3 text-muted text-uppercase small">Price</th>
                                            <th className="py-3 text-muted text-uppercase small">Quantity</th>
                                            <th className="py-3 text-muted text-uppercase small">Total</th>
                                            <th className="text-center py-3 text-muted text-uppercase small">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {cartItems.map((item) => (
                                            <tr key={item._id || item.id} className="border-bottom">
                                                <td className="ps-4 py-4">
                                                    <div className="d-flex align-items-center gap-3">
                                                        <div className="position-relative bg-white rounded-3 border p-1" style={{ width: '70px', height: '70px' }}>
                                                            <Image
                                                                src={item.thumbnail || "https://dummyjson.com/image/i/products/default.jpg"}
                                                                alt={item.title}
                                                                fill
                                                                style={{ objectFit: 'contain' }}
                                                                unoptimized
                                                            />
                                                        </div>
                                                        <div>
                                                            <h6 className="mb-0 fw-bold text-dark">{item.title}</h6>
                                                            <span className="badge bg-soft-primary text-primary border border-primary small" style={{fontSize: '0.7rem'}}>
                                                                {item.category}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="fw-bold text-dark">${item.price}</td>
                                                <td>
                                                    <div className="d-flex align-items-center gap-3 bg-light rounded-pill px-2 py-1 w-fit-content" style={{ width: 'fit-content' }}>
                                                        <button 
                                                            className="btn btn-sm btn-white rounded-circle shadow-sm"
                                                            style={{ width: '25px', height: '25px', padding: 0 }}
                                                        > - </button>
                                                        <span className="fw-bold">{item.quantity}</span>
                                                        <button 
                                                            className="btn btn-sm btn-white rounded-circle shadow-sm"
                                                            style={{ width: '25px', height: '25px', padding: 0 }}
                                                            onClick={() => addToCart(item)}
                                                        > + </button>
                                                    </div>
                                                </td>
                                                <td className="fw-bold text-primary">
                                                    ${(item.price * item.quantity).toFixed(2)}
                                                </td>
                                                <td className="text-center">
                                                    <button 
                                                        onClick={() => removeFromCart(item._id || item.id)}
                                                        className="btn btn-soft-danger btn-sm rounded-pill px-3"
                                                    >
                                                        Remove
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
                        <div className="card border-0 shadow-sm rounded-4 p-4 bg-white sticky-top" style={{ top: '20px' }}>
                            <h4 className="fw-bold mb-4 text-dark border-bottom pb-2">Order Summary</h4>
                            
                            <div className="d-flex justify-content-between mb-3">
                                <span className="text-muted">Subtotal</span>
                                <span className="fw-bold">${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span className="text-muted">Estimated Shipping</span>
                                <span className="text-success fw-bold">FREE</span>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span className="text-muted">Tax (GST)</span>
                                <span className="fw-bold">$0.00</span>
                            </div>
                            
                            <hr className="my-4" />
                            
                            <div className="d-flex justify-content-between mb-4">
                                <span className="h5 fw-bold mb-0">Order Total</span>
                                <span className="h4 mb-0 text-primary fw-bold">${cartTotal.toFixed(2)}</span>
                            </div>

                            {session ? (
                                <button className="btn btn-primary w-100 rounded-pill py-3 fw-bold shadow mb-3 text-uppercase">
                                    Proceed to Checkout
                                </button>
                            ) : (
                                <div className="text-center">
                                    <p className="text-danger small fw-bold mb-2">Please Login to checkout</p>
                                    <Link href="/api/auth/signin" className="btn btn-dark w-100 rounded-pill py-3 fw-bold shadow mb-3">
                                        Login to Checkout
                                    </Link>
                                </div>
                            )}
                            
                            <button 
                                onClick={clearCart}
                                className="btn btn-link text-muted w-100 text-decoration-none small"
                            >
                                Empty My Cart
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="text-center py-5 bg-white rounded-4 shadow-sm border">
                    <div className="mb-4" style={{ fontSize: '5rem' }}>🛒</div>
                    <h3 className="fw-bold text-dark">Your cart is currently empty</h3>
                    <p className="text-muted mb-4 px-5">
                        Before proceed to checkout you must add some products to your shopping cart.<br/>
                        You will find a lot of interesting products on our "Products" page.
                    </p>
                    <Link href="/products" className="btn btn-primary rounded-pill px-5 py-3 fw-bold shadow transition-hover">
                        Start Shopping Now
                    </Link>
                </div>
            )}
        </div>
    );
};

export default CartPage;