-- Users (extends Supabase auth.users)
create table public.profiles (
  id uuid references auth.users(id) primary key,
  nama text not null,
  tujuan text,                          -- onboarding: "lebih tenang", "istiqomah", dll
  amal_preferences jsonb default '{}',  -- which amal they want to track
  has_paid boolean default false,
  trial_entries_used int default 0,     -- counter: free tier limit (10 entries)
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Journal Entries
create table public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  content text not null,               -- user's raw journal text
  mood_score int,                      -- 1-5, extracted by AI
  themes text[],                       -- e.g. ["kecemasan", "syukur", "keluarga"]
  ai_reflection text,                  -- AI-generated reflection text
  ayat_id text,                        -- reference to ayat used
  hadits_id text,                      -- reference to hadits used (optional)
  entry_date date default current_date,
  created_at timestamptz default now()
);

-- Amal Harian Log
create table public.amal_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  log_date date default current_date,
  sholat_subuh boolean default false,
  sholat_dzuhur boolean default false,
  sholat_ashar boolean default false,
  sholat_maghrib boolean default false,
  sholat_isya boolean default false,
  tilawah boolean default false,
  tilawah_pages int default 0,
  puasa_sunnah boolean default false,
  sedekah boolean default false,
  dzikir_pagi boolean default false,
  dzikir_sore boolean default false,
  custom_amal jsonb default '{}',      -- user-defined custom amal items
  created_at timestamptz default now(),
  unique(user_id, log_date)            -- one log per day per user
);

-- Weekly AI Summaries
create table public.weekly_summaries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  week_start date not null,
  week_end date not null,
  summary_text text,                   -- full AI-generated summary
  dominant_themes text[],
  avg_mood_score numeric(3,2),
  amal_completion_pct numeric(5,2),
  generated_at timestamptz default now()
);

-- Payment Records
create table public.payment_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  platform text,                       -- "trakteer" or "saweria"
  amount int,                          -- in IDR
  reference_id text unique,            -- from payment platform webhook
  paid_at timestamptz default now()
);

-- RLS Policies
alter table public.profiles enable row level security;
alter table public.journal_entries enable row level security;
alter table public.amal_log enable row level security;
alter table public.weekly_summaries enable row level security;

-- Users can only read/write their own data
create policy "Users own their data" on public.profiles
  for all using (auth.uid() = id);

create policy "Users own their journal" on public.journal_entries
  for all using (auth.uid() = user_id);

create policy "Users own their amal" on public.amal_log
  for all using (auth.uid() = user_id);

create policy "Users own their summaries" on public.weekly_summaries
  for all using (auth.uid() = user_id);
