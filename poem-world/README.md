# Poem World

A professional poetry platform for reading, writing, and sharing poems with premium content support.

## Features

- User authentication: Signup and Login
- Homepage with featured poems, categories, and discovery sections
- Author profiles and published poem pages
- Search and filter by category, popularity, and latest poems
- Premium poems and subscription purchase flow with PayU integration
- Blog section for poetry-related articles
- Contact, About Us, Privacy Policy, Terms, and Refund Policy pages

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill your values.
3. Run the dev server:
   ```bash
   npm run dev
   ```

## Environment

Create a `.env.local` file with:

```
MONGODB_URI=your_mongodb_connection_string
PAYU_MERCHANT_KEY=your_payu_merchant_key
PAYU_SALT=your_payu_salt
PAYU_BASE_URL=https://test.payu.in
PAYU_SUCCESS_URL=https://your-domain.com/success
PAYU_FAILURE_URL=https://your-domain.com/failure
```

## Deploy

This app is ready for production deployment on Vercel or any Node.js hosting provider.
