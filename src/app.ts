import cors from 'cors';
import express from 'express';
import { env } from './config/env';
import { errorHandler, notFound } from './middleware/error.middleware';
import { apiLimiter, authLimiter } from './middleware/rateLimit.middleware';
import authRoute from './modules/auth/auth.route';
import bookingRoute from './modules/booking/booking.route';
import eventRoute from './modules/event/event.route';

const app = express();

// Vercel sits in front of the app, so the real client IP arrives in
// X-Forwarded-For. Without this the rate limiter would see one shared IP.
app.set('trust proxy', 1);

app.use(
  cors({
    origin: (origin, callback) => {
      // Requests with no Origin header (curl, Postman, server-to-server) pass.
      if (!origin || env.CORS_ORIGINS.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);

app.use(express.json());

app.use('/api', apiLimiter);

app.get('/', (_req, res) => {
  res.json({ success: true, message: 'EventHive API running' });
});

app.use('/api/v1/auth', authLimiter, authRoute);
app.use('/api/v1/events', eventRoute);
app.use('/api/v1/bookings', bookingRoute);

app.use(notFound);
app.use(errorHandler);

export default app;
