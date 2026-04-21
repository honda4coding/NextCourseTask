import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
    title: { type: String, required: true },
    price: { type: Number, required: true },
    category: String,
    description: String,
    thumbnail: String,
    id: String 
});

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);