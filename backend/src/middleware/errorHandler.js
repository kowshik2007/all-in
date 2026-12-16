export function notFound(req, res) {
  res.status(404).json({ error: `No route for ${req.method} ${req.path}` });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error.name === 'MulterError') {
    const message = error.code === 'LIMIT_FILE_SIZE'
      ? 'Files must be 10 MB or smaller.'
      : 'The upload could not be processed.';
    return res.status(400).json({ error: message });
  }
  if (error.name === 'ZodError') {
    return res.status(400).json({ error: 'Invalid request.', details: error.issues });
  }
  if (error.name === 'ValidationError') {
    return res.status(400).json({ error: 'The submitted data is invalid.' });
  }
  if (error.code === 11000) {
    return res.status(409).json({ error: 'An account with that email already exists.' });
  }
  console.error(error);
  return res.status(500).json({ error: 'An unexpected server error occurred.' });
}
