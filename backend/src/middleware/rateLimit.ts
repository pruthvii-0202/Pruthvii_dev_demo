import rateLimit from 'express-rate-limit';

export const rateLimit = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  message: 'Rate limit exceeded. Please try again later.',
});