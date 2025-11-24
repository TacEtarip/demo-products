// Create product schema using Mongoose
import { Schema, model, Document } from 'mongoose';

export interface IProductDocument extends Document {
    name: string;
    price: number;
    description?: string;
    stock: number;
}

const productSchema = new Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String },
    stock: { type: Number, required: true, default: 0 },
});

export const ProductModel = model<IProductDocument>('Product', productSchema);
