function validateSchema(req, res, next) {
  const { vendorName, email, title, description, category, budget } = req.body;

  if (!vendorName || typeof vendorName !== 'string' || !vendorName.trim()) {
    return res.status(400).json({ success: false, message: 'Vendor name must not be empty' });
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
    return res.status(400).json({ success: false, message: 'Email must have a valid email format' });
  }

  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ success: false, message: 'Project title must not be empty' });
  }

  if (!description || typeof description !== 'string' || !description.trim()) {
    return res.status(400).json({ success: false, message: 'Description must not be empty' });
  }

  if (!category || typeof category !== 'string' || !category.trim()) {
    return res.status(400).json({ success: false, message: 'Category must not be empty' });
  }

  const numericBudget = Number(budget);
  if (budget === undefined || budget === null || isNaN(numericBudget) || numericBudget <= 0) {
    return res.status(400).json({ success: false, message: 'Budget must be a positive number' });
  }

  next();
}

export default validateSchema;
