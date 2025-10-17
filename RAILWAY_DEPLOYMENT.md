# Railway Deployment Guide

This project is optimized for deployment on Railway with production-ready configurations.

## Quick Deploy to Railway

1. Connect your repository to Railway
2. Configure the required environment variables (see below)
3. Railway will automatically detect the configuration and deploy

## Required Environment Variables

Configure these in your Railway project settings:

### ePayco Configuration (Payment Gateway)
```
NEXT_PUBLIC_EPAYCO_PUBLIC_KEY=your_epayco_public_key
NEXT_PUBLIC_EPAYCO_TEST=false
EPAYCO_P_KEY=your_epayco_private_key
EPAYCO_PUBLIC_KEY=your_epayco_public_key
EPAYCO_P_CUST_ID=your_epayco_customer_id
EPAYCO_TEST=false
```
Get these values from your [ePayco dashboard](https://dashboard.epayco.co/).
**Important:** Set `EPAYCO_TEST` to `false` in production!

### Firebase Configuration
```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```
Find these values in your Firebase project settings.

### Firebase Admin SDK Configuration (Server-side)
```
FIREBASE_ADMIN_CLIENT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour Private Key Here\n-----END PRIVATE KEY-----\n"
```
These values are found in your Firebase service account JSON file.
**Important:** The private key must include the `\n` characters for line breaks!

### Google AI / Genkit API Keys
```
GOOGLE_API_KEY=
GEMINI_API_KEY=
```
Get your key from [Google AI Studio](https://aistudio.google.com/app/apikey).

### Node Environment
```
NODE_ENV=production
```
This is usually set automatically by Railway.

## Project Configuration

### Next.js Configuration (next.config.ts)
- Standalone output mode for optimized deployments
- AVIF and WebP image formats for better performance
- Gzip compression enabled
- Type checking and linting enforced in production

### Railway Configuration (railway.json)
- Nixpacks builder for Node.js 20
- Automatic restart on failure
- Optimized build and start commands

### Build Optimizations
- TypeScript strict mode enabled in production
- ESLint enforced during production builds
- Tree shaking and code splitting automatic
- Image optimization with modern formats

## Deployment Process

Railway will:
1. Install dependencies with `npm ci`
2. Build the application with `npm run build`
3. Start the server with `npm start` on port assigned by Railway

## Performance Tips

1. All environment variables must be set before deployment
2. The standalone output includes only necessary files
3. Images are automatically optimized and cached
4. Static assets are served with optimal compression

## Troubleshooting

### Build Fails
- Check that all environment variables are set
- Verify TypeScript errors are fixed (not ignored in production)
- Review build logs in Railway dashboard

### Runtime Errors
- Ensure Firebase credentials are valid
- Check that API keys have proper permissions
- Verify external API endpoints are accessible

## Files Added for Railway

- `railway.json` - Railway platform configuration
- `nixpacks.toml` - Build environment configuration
- `.railwayignore` - Files to exclude from deployment

## Local Development

To test production build locally:
```bash
npm run build
npm start
```

The app will run on http://localhost:3000
