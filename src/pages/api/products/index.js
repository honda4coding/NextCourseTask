import dbConnect from "../../../lib/mongodb";
import Product from "../../../models/Product";

export default async function handler(req, res) {
    await dbConnect();

    if (req.method === "GET") {
        try {
            const { category } = req.query; 

            let filter = {};
            if (category && category !== "all") {
                filter.category = category;
            }

            const products = await Product.find(filter); 
            
            return res.status(200).json(products);
        } catch (error) {
            return res.status(500).json({ error: "Failed to fetch products" });
        }
    }

    if (req.method === "POST") {
        try {
            const newProduct = await Product.create(req.body);
            return res.status(201).json(newProduct);
        } catch (error) {
            return res.status(400).json({ error: "Failed to create product" });
        }
    }
}