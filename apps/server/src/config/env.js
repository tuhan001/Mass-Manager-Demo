import dotenv from 'dotenv';

dotenv.config();

const splitOrigins = (value = '') =>
  value
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 5000),
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mess_manager_bd',
  jwtAccessSecret: process.env.JWT_ACCESS_SECRET || 'dev-access-secret-change-me',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || 'dev-refresh-secret-change-me',
  jwtAccessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
  jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d',
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET
  },
  mail: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    from: process.env.EMAIL_FROM || 'Mess Manager BD <noreply@example.com>'
  },
  payments: {
    bkash: {
      baseUrl: process.env.BKASH_BASE_URL,
      appKey: process.env.BKASH_APP_KEY,
      appSecret: process.env.BKASH_APP_SECRET,
      username: process.env.BKASH_USERNAME,
      password: process.env.BKASH_PASSWORD
    },
    nagad: {
      baseUrl: process.env.NAGAD_BASE_URL,
      merchantId: process.env.NAGAD_MERCHANT_ID,
      publicKey: process.env.NAGAD_PUBLIC_KEY,
      privateKey: process.env.NAGAD_PRIVATE_KEY
    },
    rocket: {
      merchantId: process.env.ROCKET_MERCHANT_ID,
      secret: process.env.ROCKET_SECRET
    }
  },
  get allowedOrigins() {
    return splitOrigins(process.env.CLIENT_URL || this.clientUrl);
  },
  isProduction() {
    return this.nodeEnv === 'production';
  }
};

export function assertProductionEnv() {
  if (!env.isProduction()) return;

  const required = [
    ['MONGO_URI', env.mongoUri],
    ['JWT_ACCESS_SECRET', process.env.JWT_ACCESS_SECRET],
    ['JWT_REFRESH_SECRET', process.env.JWT_REFRESH_SECRET],
    ['CLIENT_URL', process.env.CLIENT_URL]
  ];

  const missing = required.filter(([, value]) => !value).map(([key]) => key);
  if (missing.length) {
    throw new Error(`Missing required production environment variables: ${missing.join(', ')}`);
  }

  if (env.jwtAccessSecret.length < 32 || env.jwtRefreshSecret.length < 32) {
    throw new Error('JWT secrets must be at least 32 characters in production.');
  }
}
