const errorHandler = (err, req, res, next) => {
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ message: 'File too large. Max size is 200KB.' });
  }

return res.status(err.cause || 400).json({
    message: err.message,
    stack:process.env.MODE==='dev'?err.stack:undefined
})
  };
  
  export default errorHandler;