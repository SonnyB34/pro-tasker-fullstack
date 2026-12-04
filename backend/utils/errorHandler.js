export const errorHandler = (err, req, res, next) => {
  if (err.name === 'CastError') {
    return res.status(404).json({ message: 'Resource not found!' });
  }

  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }
  console.error(err);
  res.status(500).json({ message: 'Server error!' });
};
