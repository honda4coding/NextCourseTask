import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';

const ProductDetails = ({ product }) => {
    const router = useRouter();

    if (router.isFallback) {
        return <div className="text-center py-5">Loading Product Details...</div>;
    }

    if (!product) {
        return <div className="text-center py-5">Product not found.</div>;
    }

    return (
        <div className="container py-5">
            <button className="btn btn-outline-primary mb-4" onClick={() => router.back()}>
                ← Back to Products
            </button>
            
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
};

export default ProductDetails;

export async function getStaticPaths() {
    try {
        const res = await fetch("http://localhost:3000/api/products");
        const products = await res.json();

        const paths = products.map((p) => ({
            params: { id: p._id.toString() }, 
        }));

        return { 
            paths, 
            fallback: 'blocking'
        };
    } catch (error) {
        console.error("Error in getStaticPaths:", error);
        return { paths: [], fallback: 'blocking' };
    }
}

export async function getStaticProps({ params }) {
    const { id } = params;
    
    try {
        const res = await fetch(`http://localhost:3000/api/products/${id}`);
        
        if (!res.ok) {
            console.error(`Product with id ${id} not found in API`);
            return { notFound: true };
        }

        const data = await res.json();

        return {
            props: { product: data },
            revalidate: 10 
        };
    } catch (error) {
        console.error("Fetch error in getStaticProps:", error);
        return { notFound: true };
    }
}