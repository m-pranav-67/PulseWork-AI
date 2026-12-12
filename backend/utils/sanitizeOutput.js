const sanitizeOutput = (text) => {
  return String(text || '').replace(/<[^>]*>/g, '').trim();
};

export default sanitizeOutput;
