'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

const AddProduct = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        title: '',
        price: '',
        category: 'beauty',
        description: '',
        thumbnail: "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp"
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        // Validation
        if (!formData.title.trim()) {
            setError('Product title is required');
            return;
        }
        if (!formData.price || Number(formData.price) <= 0) {
            setError('Please enter a valid price');
            return;
        }
        if (!formData.description.trim()) {
            setError('Product description is required');
            return;
        }

        setLoading(true);
        
        try {
            const res = await fetch('http://localhost:4000/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    price: Number(formData.price), 
                    id: Date.now()
                })
            });

            if (!res.ok) {
                throw new Error('Failed to add product');
            }

            alert('Product Added Successfully!');
            router.push('/products');
        } catch (err) {
            console.error("Add failed:", err);
            setError(err.message || 'Failed to add product. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow p-4 border-0">
                        <h2 className="fw-bold mb-4">Add New Product</h2>
                        
                        {error && (
                            <div className="alert alert-danger alert-dismissible fade show" role="alert">
                                {error}
                                <button type="button" className="btn-close" onClick={() => setError('')}></button>
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">Product Title</label>
                                <input 
                                    type="text" 
                                    className="form-control" 
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Price ($)</label>
                                <input 
                                    type="number" 
                                    step="0.01"
                                    className="form-control" 
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Category</label>
                                <select 
                                    className="form-select"
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                >
                                    <option value="beauty">Beauty</option>
                                    <option value="fragrances">Fragrances</option>
                                    <option value="furniture">Furniture</option>
                                    <option value="groceries">Groceries</option>
                                </select>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Description</label>
                                <textarea 
                                    className="form-control" 
                                    rows="3" 
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Thumbnail URL</label>
                                <input 
                                    type="url" 
                                    className="form-control" 
                                    name="thumbnail"
                                    value={formData.thumbnail}
                                    onChange={handleChange}
                                />
                            </div>
                            <button 
                                type="submit" 
                                className="btn btn-primary w-100 fw-bold py-2"
                                disabled={loading}
                            >
                                {loading ? 'Saving...' : 'Save Product'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddProduct;