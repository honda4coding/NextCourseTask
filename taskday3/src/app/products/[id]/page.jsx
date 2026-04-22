import React from 'react';
import Image from 'next/image';

export async function generateStaticParams() {
    try {
        const res = await fetch('http://localhost:4000/products', { cache: 'no-store' });
        const products = await res.json();
        return products.slice(0, 10).map((product) => ({ id: product.id.toString() }));
    } catch (error) {
        console.error('Failed to generate params:', error);
        return [];
    }
}

async function getProduct(id) {
    try {
        const res = await fetch(`http://localhost:4000/products/${id}`, { cache: 'no-store' });
        if (res.status === 404) return null;
        return res.json();
    } catch (error) {
        console.error('Fetch error:', error);
        return null;
    }
}

export default async function ProductDetails({ params }) {
    const product = await getProduct(params.id);

    if (!product) {
        return <div className="text-center py-5">Product not found</div>;
    }

    return (
        <div className="container py-5">
            <a href="/products" className="btn btn-outline-primary mb-4">
                ← Back to Products
            </a>
            
            <div className="row align-items-center">
                <div className="col-md-6 text-center bg-light rounded p-5">
                    <div className="position-relative" style={{ height: '400px' }}>
                        <Image 
                            src={product.thumbnail} 
                            alt={product.title} 
                            fill 
                            unoptimized
                            style={{ objectFit: 'contain' }}
                        />
                    </div>
                </div>
                
                <div className="col-md-6 ps-md-5 mt-4 mt-md-0">
                    <span className="badge bg-primary mb-2">{product.category}</span>
                    <h1 className="fw-bold mb-3">{product.title}</h1>
                    <p className="text-muted fs-5 mb-4">{product.description}</p>
                    <h2 className="text-success fw-bold mb-4">${product.price}</h2>
                    
                    <div className="d-flex gap-3">
                        <button className="btn btn-dark btn-lg px-5 rounded-pill">Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>
    );
}