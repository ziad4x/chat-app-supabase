Create Table public.profiles(
        id UUID PRIMARY KEY REFERENCES auth.users(id)
        ON DELETE CASCADE,

    username TEXT UNIQUE,
    full_name TEXT,
    avatar_url TEXT,
    bio TEXT,

    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.profiles
ENABLE ROW LEVEL SECURITY;

-- Authenticated users can view profiles
CREATE POLICY "Authenticated users can view profiles"
ON public.profiles
FOR SELECT
TO authenticated
USING (true);

-- Users can update their own profiles
CREATE POLICY "Users can update their own profiles"
ON public.profiles
FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);