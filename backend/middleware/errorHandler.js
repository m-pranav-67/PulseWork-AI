const errorHandler = (error, req, res, next) => {
  console.error(error.message);
  const statusCode = error.statusCode || (typeof error.status === 'number' ? error.status : 500);
  res.status(statusCode).json({
    success: false,
    message: error.message || 'Internal Server Error',
  });
};

export default errorHandler;
