const fields = ['itemName', 'category', 'description', 'type', 'location', 'date', 'contact', 'status'];
const allowedTypes = new Set(['Lost', 'Found']);
const allowedStatuses = new Set(['Active', 'Claimed']);
const allowedCategories = new Set(['Electronics', 'Documents', 'Keys', 'Wallet & Cards', 'Bags', 'Books', 'Clothing', 'Other']);

export function validateItemPayload({ partial = false, allowStatus = true } = {}) {
  return (req, res, next) => {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({ success: false, message: 'Request body must be a JSON object.' });
    }

    const unknownFields = Object.keys(req.body).filter((field) => !fields.includes(field));
    if (unknownFields.length) {
      return res.status(400).json({ success: false, message: `Unsupported field(s): ${unknownFields.join(', ')}.` });
    }
    if (!allowStatus && Object.hasOwn(req.body, 'status')) {
      return res.status(400).json({ success: false, message: 'Status can only be changed through the claim endpoint.' });
    }
    if (Object.hasOwn(req.body, 'type') && !allowedTypes.has(req.body.type)) {
      return res.status(400).json({ success: false, message: 'Type must be Lost or Found.' });
    }
    if (Object.hasOwn(req.body, 'category') && !allowedCategories.has(req.body.category)) {
      return res.status(400).json({ success: false, message: 'Category is not supported.' });
    }
    if (Object.hasOwn(req.body, 'status') && !allowedStatuses.has(req.body.status)) {
      return res.status(400).json({ success: false, message: 'Status must be Active or Claimed.' });
    }
    const required = ['itemName', 'category', 'description', 'type', 'location', 'date', 'contact'];
    if (!partial) {
      const missing = required.filter((field) => typeof req.body[field] !== 'string' && !req.body[field]);
      if (missing.length) return res.status(400).json({ success: false, message: `Missing required field(s): ${missing.join(', ')}.` });
    }
    for (const field of ['itemName', 'category', 'description', 'location', 'contact']) {
      if (Object.hasOwn(req.body, field) && (typeof req.body[field] !== 'string' || !req.body[field].trim())) {
        return res.status(400).json({ success: false, message: `${field} must be a non-empty string.` });
      }
    }
    if (Object.hasOwn(req.body, 'date') && (typeof req.body.date !== 'string' || Number.isNaN(Date.parse(req.body.date)))) {
      return res.status(400).json({ success: false, message: 'Date must be a valid date.' });
    }
    next();
  };
}

export function validateListQuery(req, res, next) {
  const checks = [
    ['type', ['Lost', 'Found', 'All']],
    ['status', ['Active', 'Claimed', 'All']]
  ];
  for (const [key, values] of checks) {
    if (req.query[key] && !values.includes(req.query[key])) {
      return res.status(400).json({ success: false, message: `${key} must be one of: ${values.join(', ')}.` });
    }
  }
  next();
}
