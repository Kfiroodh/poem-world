-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Drop existing tables if they exist (uncomment the lines below if you want to recreate)
-- DROP TABLE IF EXISTS memories;
-- DROP TABLE IF EXISTS profiles;

-- Create profiles table (only if it doesn't exist)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  name TEXT NOT NULL,
  school_type TEXT NOT NULL CHECK (school_type IN ('Navodaya', 'Non-Navodaya')),
  school_name TEXT NOT NULL,
  batch TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create memories table (only if it doesn't exist)
CREATE TABLE IF NOT EXISTS memories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  school_type TEXT NOT NULL,
  school_name TEXT NOT NULL,
  batch TEXT NOT NULL,
  image_url TEXT NOT NULL,
  caption TEXT,
  tag TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (will work even if already enabled)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE memories ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (to avoid conflicts)
DROP POLICY IF EXISTS "Users can view their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;
DROP POLICY IF EXISTS "Anyone can view memories" ON memories;
DROP POLICY IF EXISTS "Authenticated users can insert memories" ON memories;

-- Recreate policies
CREATE POLICY "Users can view their own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert their own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Anyone can view memories" ON memories FOR SELECT USING (true);
CREATE POLICY "Authenticated users can insert memories" ON memories FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Storage bucket policies for memories
-- Create the memories bucket if it doesn't exist (run this in SQL Editor)
INSERT INTO storage.buckets (id, name, public) 
VALUES ('memories', 'memories', true)
ON CONFLICT (id) DO NOTHING;

-- Allow anyone to view memory images
DROP POLICY IF EXISTS "Anyone can view memory images" ON storage.objects;
CREATE POLICY "Anyone can view memory images" ON storage.objects FOR SELECT USING (bucket_id = 'memories');

-- Allow authenticated users to upload memory images
DROP POLICY IF EXISTS "Authenticated users can upload memory images" ON storage.objects;
CREATE POLICY "Authenticated users can upload memory images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'memories' AND auth.role() = 'authenticated');

-- Allow users to delete their own memory images
DROP POLICY IF EXISTS "Users can delete their own memory images" ON storage.objects;
CREATE POLICY "Users can delete their own memory images" ON storage.objects FOR DELETE USING (bucket_id = 'memories' AND auth.uid()::text = (storage.foldername(name))[1]);