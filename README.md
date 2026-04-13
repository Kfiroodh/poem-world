# Navodaya Memories

A modern, responsive web application for sharing and exploring memories from school life, built with Next.js and Supabase.

## Features

- User authentication (Signup/Login) with Supabase Auth
- School and batch selection for personalized feeds
- Upload memories with images, captions, and tags
- Explore feed showing memories from the same school and batch
- Modern UI with gradients, animations, and responsive design
- Deployed on Vercel

## Tech Stack

- Frontend: Next.js 16, React 19, TypeScript, Tailwind CSS
- Backend: Supabase (Auth, Database, Storage)
- Deployment: Vercel

## Setup

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Create a Supabase project at [supabase.com](https://supabase.com)

3. Get your project URL and anon key from the Supabase dashboard.

4. Create a `.env.local` file in the root directory:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. Run the SQL schema in `supabase-schema.sql` in your Supabase SQL editor.

6. Create a storage bucket named `memories` in Supabase Storage and set it to public.

7. Run the development server:
   ```bash
   npm run dev
   ```

8. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

- `profiles`: User profiles with school and batch info
- `memories`: Uploaded memories with images and metadata

## Deployment

Deploy to Vercel by connecting your GitHub repository. Add the environment variables in Vercel's dashboard.

## Contributing

Feel free to contribute by opening issues or pull requests.
