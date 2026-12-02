const ALLOWED_FIELDS = [
  'vendorName',
  'email',
  'title',
  'description',
  'category',
  'budget',
  'status',
];

const hasHtmlTags = (str) => /<[^>]*>/g.test(str);

const sanitizeString = (val) => String(val).replace(/<[^>]*>/g, '').trim();

function validateSchema(req, res, next) {
  const bodyKeys = Object.keys(req.body || {});
  const unexpectedFields = bodyKeys.filter((key) => !ALLOWED_FIELDS.includes(key));

  if (unexpectedFields.length > 0) {
    return res.status(400).json({
      success: false,
      message: `Unexpected fields: ${unexpectedFields.join(', ')}`,
    });
  }

  const { vendorName, email, title, description, category, budget, status } = req.body;

  const stringFields = { vendorName, email, title, description, category };
  for (const [field, value] of Object.entries(stringFields)) {
    if (typeof value !== 'string' || !value.trim()) {
      return res.status(400).json({
        success: false,
        message: `${field} must not be empty`,
      });
    }
    if (hasHtmlTags(value)) {
      return res.status(400).json({
        success: false,
        message: `${field} contains unsafe HTML content`,
      });
    }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({
      success: false,
      message: 'Email must have a valid email format',
    });
  }

  const numericBudget = Number(budget);
  if (budget === undefined || budget === null || budget === '' || isNaN(numericBudget) || numericBudget <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Budget must be a positive number',
    });
  }

  if (status !== undefined) {
    if (typeof status !== 'string' || hasHtmlTags(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status value',
      });
    }
  }

  // Replace req.body with sanitized allowlisted fields only
  req.body = {
    vendorName: sanitizeString(vendorName),
    email: sanitizeString(email).toLowerCase(),
    title: sanitizeString(title),
    description: sanitizeString(description),
    category: sanitizeString(category),
    budget: numericBudget,
    ...(status ? { status: sanitizeString(status) } : {}),
  };

  next();
}

export default validateSchema;
