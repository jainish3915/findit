export function notFound(req, res) {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  console.error(err);
  if (err.name === 'ValidationError') {
    return res.status(400).json({ success: false, message: Object.values(err.errors).map((e) => e.message).join('. ') });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ success: false, message: 'Invalid item ID.' });
  }
  if (err.code === 11000) {
    return res.status(409).json({ success: false, message: 'A report with these details already exists.' });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, message: 'Request body contains invalid JSON.' });
  }
  if (['MongoNetworkError', 'MongoServerSelectionError', 'MongooseServerSelectionError'].includes(err.name)) {
    return res.status(503).json({ success: false, message: 'Database is unavailable. Check the MongoDB connection and try again.' });
  }
  res.status(err.statusCode || 500).json({ success: false, message: err.message || 'Server error.' });
}
