const errorHandler = (error, req, res, next) => {
  console.error(error.message);

  // Multer file size limit error
  if (error.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      success: false,
      message: 'File size exceeds 5 MB limit',
    });
  }

  // Multer invalid file type error
  if (error.message && error.message.includes('Invalid file type')) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  // Mongoose validation error
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((err) => err.message);
    return res.status(400).json({
      success: false,
      message: messages.join(', '),
    });
  }

  // Invalid MongoDB ObjectId (CastError)
  if (error.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid ID format',
    });
  }

  // MongoDB duplicate key error
  if (error.code === 11000) {
    return res.status(400).json({
      success: false,
      message: 'Duplicate field value entered',
    });
  }

  const statusCode = error.statusCode || (typeof error.status === 'number' ? error.status : 500);
  res.status(statusCode).json({
    success: false,
    message: error.message || 'Internal Server Error',
  });
};

export default errorHandler;
