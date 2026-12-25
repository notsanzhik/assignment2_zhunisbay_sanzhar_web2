module.exports = function logger(req, res, next) {
  const startedAt = Date.now();
  res.once('finish', () => {
    const timestamp = new Date(startedAt).toISOString();
    const ms = Date.now() - startedAt;
    console.log(`[${timestamp}] ${req.id.slice(0, 8)} ${req.method} ${req.originalUrl} ${res.statusCode} - ${ms}ms`);
  });
  next();
};