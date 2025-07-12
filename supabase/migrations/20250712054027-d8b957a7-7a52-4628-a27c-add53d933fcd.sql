
-- Create waitlist table to store waitlist form submissions
CREATE TABLE public.waitlist (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  facility_name TEXT NOT NULL,
  facility_type TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  location TEXT NOT NULL,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create contacts table to store contact form submissions
CREATE TABLE public.contacts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security (RLS) for both tables
ALTER TABLE public.waitlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;

-- Create policies to allow anyone to insert data (public forms)
CREATE POLICY "Anyone can submit waitlist form" 
  ON public.waitlist 
  FOR INSERT 
  WITH CHECK (true);

CREATE POLICY "Anyone can submit contact form" 
  ON public.contacts 
  FOR INSERT 
  WITH CHECK (true);

-- Create policies to allow authenticated users to view submissions (for admin purposes)
CREATE POLICY "Authenticated users can view waitlist submissions" 
  ON public.waitlist 
  FOR SELECT 
  USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can view contact submissions" 
  ON public.contacts 
  FOR SELECT 
  USING (auth.role() = 'authenticated');
