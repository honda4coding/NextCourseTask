import React from 'react';
import ProductsComponent from '../components/productsComponent';

export default function ProductsPage({ productsData }) {
    return <ProductsComponent products={productsData} />;
}

export async function getStaticProps() {
    try {
        const res = await fetch("http://localhost:3000/api/products");
        const data = await res.json();

        return {
            props: {
                productsData: data,
            },
            revalidate: 10,
        };
    } catch (error) {
        console.error("ISR Fetch Error:", error);
        return { props: { productsData: [] } };
    }
}