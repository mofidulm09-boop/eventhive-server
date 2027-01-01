// Vercel runs this file as the serverless function for every request.
// It loads the already-compiled Express app from dist/, which `npm run build`
// produces with tsup. Keeping this file plain JavaScript means Vercel never
// has to type-check anything, so the build cannot fail on TypeScript config.
const built = require('../dist/server.js');

module.exports = built.default || built;
