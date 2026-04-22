'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';

const EditProduct = () => {
    const router = useRouter();
    const params = useParams();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        title: '',
        price: '',
        category: 'beauty',
        description: '',
        thumbnail: ''
    });

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`http://localhost:4000/products/${params.id}`);
                if (!res.ok) throw new Error('Product not found');
                const product = await res.json();
                setFormData(product);
                setLoading(false);
            } catch (err) {
                setError(err.message || 'Failed to load product');
                setLoading(false);
            }
        };

        if (params.id) {
            fetchProduct();
        }
    }, [params.id]);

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

        setSaving(true);
        
        try {
            const res = await fetch(`http://localhost:4000/products/${params.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    price: Number(formData.price)
                })
            });

            if (!res.ok) {
                throw new Error('Failed to update product');
            }

            alert('Product Updated Successfully!');
            router.push('/products');
        } catch (err) {
            console.error("Update failed:", err);
            setError(err.message || 'Failed to update product. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow p-4 border-0">
                        <h2 className="fw-bold mb-4">Edit Product</h2>
                        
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
                            <div className="d-flex gap-2">
                                <button 
                                    type="submit" 
                                    className="btn btn-primary grow fw-bold py-2"
                                    disabled={saving}
                                >
                                    {saving ? 'Saving...' : 'Update Product'}
                                </button>
                                <button 
                                    type="button" 
                                    className="btn btn-secondary grow fw-bold py-2"
                                    onClick={() => router.back()}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditProduct;
