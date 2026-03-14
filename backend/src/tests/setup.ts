// Ensure test environment variables are set before any module loads env.ts
process.env.NODE_ENV = 'test';
process.env.PORT = '3001';
process.env.MONGO_URI = process.env.MONGO_URI ?? 'mongodb://localhost:27017/app_db_test';
process.env.CORS_ORIGINS = 'http://localhost:5173';
