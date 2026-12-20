import mongoose from 'mongoose';

const categories = ['Electronics', 'Documents', 'Keys', 'Wallet & Cards', 'Bags', 'Books', 'Clothing', 'Other'];

const itemSchema = new mongoose.Schema({
  itemName: { type: String, required: [true, 'Item name is required'], trim: true, minlength: [2, 'Item name must be at least 2 characters'], maxlength: [100, 'Item name cannot exceed 100 characters'] },
  category: { type: String, enum: categories, required: [true, 'Category is required'], trim: true, maxlength: [50, 'Category cannot exceed 50 characters'] },
  description: { type: String, required: [true, 'Description is required'], trim: true, minlength: [5, 'Description must be at least 5 characters'], maxlength: [1000, 'Description cannot exceed 1000 characters'] },
  type: { type: String, enum: ['Lost', 'Found'], required: [true, 'Item type is required'] },
  location: { type: String, required: [true, 'Location is required'], trim: true, minlength: [2, 'Location must be at least 2 characters'], maxlength: [150, 'Location cannot exceed 150 characters'] },
  date: { type: Date, required: [true, 'Date is required'], validate: { validator: (value) => value <= new Date(), message: 'Date cannot be in the future' } },
  contact: { type: String, required: [true, 'Contact information is required'], trim: true, minlength: [5, 'Contact information must be at least 5 characters'], maxlength: [160, 'Contact information cannot exceed 160 characters'] },
  status: { type: String, enum: ['Active', 'Claimed'], default: 'Active' }
}, { timestamps: true });

export default mongoose.model('Item', itemSchema);
