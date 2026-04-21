import mongoose from 'mongoose';

const dbConnect = async () => {
    if (mongoose.connection.readyState >= 1) return;

    try {
        const URI = process.env.MONGODB_URI; 
        
        if (!URI) {
            throw new Error("Please define the MONGODB_URI environment variable");
        }

        await mongoose.connect(URI);
        console.log("🚀 Connected to MongoDB Atlas via Environment Variables!");
    } catch (error) {
        console.error("❌ DB Connection Error:", error.message);
    }
};

export default dbConnect;