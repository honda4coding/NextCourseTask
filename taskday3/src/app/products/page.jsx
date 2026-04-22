import React from 'react';
import ProductsComponent from '@/app/component/productsComponent/page';

const Products = async () => {
    let productsData = [];

    try {
        const res = await fetch("http://localhost:4000/products", { 
            cache: 'no-store' 
        });
        
        if (res.ok) {
            productsData = await res.json();
        }
    } catch (error) {
        console.error("Failed to fetch products:", error);
    }

    return (
        <section className="bg-light min-vh-100 py-5">
            <div className="container">
                <div className="row mb-4">
                    <div className="col-12 text-center">
                        <h2 className="fw-bold display-6 text-dark mb-2">Our Collection</h2>
                        <div className="bg-primary mx-auto rounded-pill" style={{ width: '60px', height: '4px' }}></div>
                    </div>
                </div>
                
                <div className="bg-white rounded-4 shadow-sm p-4">
                    <ProductsComponent products={productsData} />
                </div>
            </div>
        </section>
    );
};

export default Products;