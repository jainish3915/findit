import mongoose from 'mongoose';
import Item from '../models/Item.js';

const allowedFields = ['itemName', 'category', 'description', 'type', 'location', 'date', 'contact', 'status'];

function payloadOnly(body) {
  return Object.fromEntries(allowedFields.filter((field) => Object.hasOwn(body, field)).map((field) => [field, body[field]]));
}

function badId(id) {
  const error = new Error('Invalid item ID.');
  error.statusCode = 400;
  return !mongoose.Types.ObjectId.isValid(id) ? error : null;
}

export async function getItems(req, res, next) {
  try {
    const { search, category, type, status } = req.query;
    const query = {};
    if (search?.trim()) query.itemName = { $regex: search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
    if (category && category !== 'All') query.category = category;
    if (type && type !== 'All') query.type = type;
    if (status && status !== 'All') query.status = status;
    const items = await Item.find(query).sort({ createdAt: -1 });
    res.json({ success: true, data: items });
  } catch (error) { next(error); }
}

export async function getStats(req, res, next) {
  try {
    const [total, lost, found, active, claimed] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ type: 'Lost' }),
      Item.countDocuments({ type: 'Found' }),
      Item.countDocuments({ status: 'Active' }),
      Item.countDocuments({ status: 'Claimed' })
    ]);
    res.json({ success: true, data: { total, lost, found, active, claimed } });
  } catch (error) { next(error); }
}

export async function getItem(req, res, next) {
  try {
    const idError = badId(req.params.id); if (idError) return next(idError);
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found.' });
    res.json({ success: true, data: item });
  } catch (error) { next(error); }
}

export async function createItem(req, res, next) {
  try {
    const item = await Item.create(payloadOnly(req.body));
    res.status(201).json({ success: true, message: 'Item reported successfully.', data: item });
  } catch (error) { next(error); }
}

export async function updateItem(req, res, next) {
  try {
    const idError = badId(req.params.id); if (idError) return next(idError);
    const update = payloadOnly(req.body);
    if (!Object.keys(update).length) return res.status(400).json({ success: false, message: 'At least one supported field is required to update an item.' });
    const item = await Item.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true, context: 'query' });
    if (!item) return res.status(404).json({ success: false, message: 'Item not found.' });
    res.json({ success: true, message: 'Item updated successfully.', data: item });
  } catch (error) { next(error); }
}

export async function updateStatus(req, res, next) {
  try {
    const idError = badId(req.params.id); if (idError) return next(idError);
    if (!req.body || req.body.status !== 'Claimed') return res.status(400).json({ success: false, message: 'Only the Claimed status can be set here.' });
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found.' });
    if (item.status === 'Claimed') return res.status(409).json({ success: false, message: 'This item is already claimed.' });
    item.status = 'Claimed';
    await item.save();
    res.json({ success: true, message: 'Item marked as claimed.', data: item });
  } catch (error) { next(error); }
}

export async function deleteItem(req, res, next) {
  try {
    const idError = badId(req.params.id); if (idError) return next(idError);
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found.' });
    res.json({ success: true, message: 'Item deleted successfully.' });
  } catch (error) { next(error); }
}
