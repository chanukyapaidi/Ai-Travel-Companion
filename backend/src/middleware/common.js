export const requestLogger = (req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(
      `${req.method} ${req.path} ${res.statusCode} ${duration}ms`
    );
  });
  
  next();
};

export const corsMiddleware = (req, res, next) => {
  const allowedOrigins = (process.env.CORS_ORIGIN || '*')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  const requestOrigin = req.headers.origin;
  const isAllowedOrigin = requestOrigin && (allowedOrigins.includes(requestOrigin) || allowedOrigins.includes('*'));
  const originToSet = isAllowedOrigin ? requestOrigin : allowedOrigins.includes('*') ? '*' : undefined;
  const allowCredentials = isAllowedOrigin && !allowedOrigins.includes('*');

  console.log(
    '[CORS] request origin=', requestOrigin,
    'allowedOrigins=', allowedOrigins,
    'originToSet=', originToSet,
    'allowCredentials=', allowCredentials
  );

  if (originToSet) {
    res.header('Access-Control-Allow-Origin', originToSet);
  }
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (allowCredentials) {
    res.header('Access-Control-Allow-Credentials', 'true');
  }

  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }

  next();
};
