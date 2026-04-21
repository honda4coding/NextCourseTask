import dbConnect from "../../../lib/mongodb";
import Product from "../../../models/Product";

export default async function handler(req, res) {
    await dbConnect();
    const { id } = req.query;

    if (req.method === "GET") {
        try {
            const product = await Product.findById(id); 
            if (!product) return res.status(404).json({ error: "Product Not Found" });
            return res.status(200).json(product);
        } catch (error) {
            return res.status(400).json({ error: "Invalid ID format" });
        }
    }

    if (req.method === "PUT") {
        try {
            const updated = await Product.findByIdAndUpdate(id, req.body, { new: true });
            return res.status(200).json(updated);
        } catch (error) {
            return res.status(400).json({ error: "Update failed" });
        }
    }

    if (req.method === "DELETE") {
        try {
            const deleted = await Product.findByIdAndDelete(id);
            if (!deleted) {
                return res.status(404).json({ error: "Product not found in database" });
            }
            return res.status(200).json({ message: "Deleted successfully" });
        } catch (error) {
            return res.status(500).json({ error: "Delete operation failed" });
        }
    }
}