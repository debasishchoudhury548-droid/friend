-- Create plans table
CREATE TABLE public.plans (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  time TEXT NOT NULL,
  game TEXT NOT NULL,
  custom_game TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create RSVPs table
CREATE TABLE public.rsvps (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  plan_id UUID NOT NULL REFERENCES public.plans(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('in', 'out', 'maybe')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(plan_id, user_id)
);

-- Enable RLS
ALTER TABLE public.plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;

-- Plans policies: All authenticated users can view and create plans
CREATE POLICY "Anyone can view plans" ON public.plans
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authenticated users can create plans" ON public.plans
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own plans" ON public.plans
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- RSVPs policies: All authenticated users can view, create and update RSVPs
CREATE POLICY "Anyone can view RSVPs" ON public.rsvps
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Users can create their own RSVPs" ON public.rsvps
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own RSVPs" ON public.rsvps
  FOR UPDATE TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own RSVPs" ON public.rsvps
  FOR DELETE TO authenticated USING (auth.uid() = user_id);