/// <reference path="../src/types/express.d.ts" />
import app from '../src/app';

// Vercel runs this file as a serverless function. The Express app is exported
// as the handler; vercel.json rewrites every path to here.
export default app;