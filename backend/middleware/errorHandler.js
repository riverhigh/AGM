module.exports = (err, req, res, next) => {
  console.error(err.stack);
  
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: 'Validation Error', errors: err.errors });
  }
  
  if (err.code === '23505') {
    // PostgreSQL unique violation
    return res.status(409).json({ message: 'Resource already exists.', detail: err.detail });
  }

  if (err.code === '23503') {
    // PostgreSQL foreign key violation
    return res.status(400).json({ message: 'Referenced resource does not exist.', detail: err.detail });
  }

  res.status(500).json({ message: 'Internal Server Error' });
};
