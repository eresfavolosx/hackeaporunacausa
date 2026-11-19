const crypto = require('crypto');

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a), 'utf8');
  const bufB = Buffer.from(String(b), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function extractToken(req) {
  const authHeader = req.get('authorization') || '';
  if (authHeader.toLowerCase().startsWith('bearer ')) {
    return authHeader.slice(7).trim();
  }
  const apiKeyHeader = req.get('x-api-key');
  return apiKeyHeader ? apiKeyHeader.trim() : '';
}

function requireApiAuth(req, res, next) {
  const expectedKey = process.env.API_KEY || process.env.MENTOR_API_KEY;
  if (!expectedKey) {
    return res.status(503).json({ message: 'API authentication is not configured' });
  }

  const provided = extractToken(req);
  if (!provided || !safeEqual(provided, expectedKey)) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  return next();
}

module.exports = { requireApiAuth };
