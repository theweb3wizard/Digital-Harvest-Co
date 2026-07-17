-- Digital Harvest Co. — Full Production Schema
-- Run this in Supabase SQL Editor

-- 1. CATEGORIES
create table if not exists categories (
  id bigint generated always as identity primary key,
  name text not null,
  slug text not null unique,
  description text,
  created_at timestamptz default now()
);

-- 2. PRODUCTS
create table if not exists products (
  id bigint generated always as identity primary key,
  name text not null,
  slug text not null unique,
  description text not null,
  price decimal(10,2) not null check (price >= 0),
  compare_at_price decimal(10,2) check (compare_at_price >= 0),
  image_storage_path text,
  category_id bigint references categories(id) on delete set null,
  format text default 'PDF' check (format in ('PDF','Spreadsheet','Notion Template','Template Kit')),
  published boolean default false,
  featured boolean default false,
  paddle_price_id text,
  created_at timestamptz default now()
);

-- 3. BLOG POSTS
create table if not exists blog_posts (
  id bigint generated always as identity primary key,
  title text not null,
  slug text not null unique,
  excerpt text not null,
  content text not null,
  category text not null default 'general',
  published boolean default false,
  featured_image text,
  created_at timestamptz default now()
);

-- 4. CUSTOMERS
create table if not exists customers (
  id uuid default gen_random_uuid() primary key,
  email text not null unique,
  name text,
  auth_user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz default now()
);

-- 5. ORDERS
create table if not exists orders (
  id bigint generated always as identity primary key,
  customer_id uuid references customers(id) on delete cascade,
  product_id bigint references products(id) on delete set null,
  paddle_order_id text not null unique,
  amount decimal(10,2) not null check (amount >= 0),
  currency text default 'USD',
  status text not null default 'completed' check (status in ('pending','completed','refunded')),
  created_at timestamptz default now()
);

-- 6. DOWNLOAD LOG
create table if not exists downloads (
  id bigint generated always as identity primary key,
  order_id bigint references orders(id) on delete cascade,
  product_id bigint references products(id) on delete set null,
  ip_address text,
  downloaded_at timestamptz default now()
);

-- 7. SUBSCRIBERS
create table if not exists subscribers (
  id bigint generated always as identity primary key,
  email text not null unique,
  unsubscribed boolean default false,
  created_at timestamptz default now()
);

-- ========== INDEXES ==========
create index if not exists idx_products_slug on products(slug);
create index if not exists idx_products_published on products(published);
create index if not exists idx_products_category on products(category_id);
create index if not exists idx_products_featured on products(featured);
create index if not exists idx_blog_posts_slug on blog_posts(slug);
create index if not exists idx_blog_posts_published on blog_posts(published);
create index if not exists idx_orders_customer on orders(customer_id);
create index if not exists idx_orders_paddle on orders(paddle_order_id);
create index if not exists idx_customers_email on customers(email);
create index if not exists idx_downloads_order on downloads(order_id);

-- ========== ROW LEVEL SECURITY ==========
alter table products enable row level security;
alter table categories enable row level security;
alter table blog_posts enable row level security;
alter table orders enable row level security;
alter table customers enable row level security;
alter table subscribers enable row level security;
alter table downloads enable row level security;

-- Grant table access to anon and authenticated roles
grant usage on schema public to anon, authenticated;
grant select on all tables in schema public to anon, authenticated;
grant insert on subscribers to anon;

-- Products: published ones are publicly readable
create policy "Published products are publicly readable"
  on products for select
  to anon, authenticated
  using (published = true);

-- Products: admins can do all (via service role only)
create policy "Admins can manage products"
  on products for all
  to authenticated
  using (auth.role() = 'service_role');

-- Categories: publicly readable
create policy "Categories are publicly readable"
  on categories for select
  to anon, authenticated
  using (true);

-- Blog posts: published ones are publicly readable
create policy "Published blog posts are publicly readable"
  on blog_posts for select
  to anon, authenticated
  using (published = true);

-- Orders: customers can read their own
create policy "Customers can read own orders"
  on orders for select
  to authenticated
  using (
    customer_id in (
      select id from customers
      where auth_user_id = auth.uid()
    )
  );

-- Customers: can read own profile
create policy "Customers can read own profile"
  on customers for select
  to authenticated
  using (auth_user_id = auth.uid());

-- Subscribers: anyone can subscribe
create policy "Anyone can subscribe"
  on subscribers for insert
  to anon
  with check (true);

-- Downloads: customers can read their own
create policy "Customers can read own downloads"
  on downloads for select
  to authenticated
  using (
    order_id in (
      select o.id from orders o
      join customers c on c.id = o.customer_id
      where c.auth_user_id = auth.uid()
    )
  );

-- ========== SUPABASE STORAGE BUCKETS ==========
-- Run in Supabase Dashboard > Storage
-- 1. Create bucket: 'products' (public, but files served via signed URLs)
-- 2. Create bucket: 'blog-images' (public)

-- ========== SEED DATA ==========

-- CATEGORIES (aligned with 5 researched niches)
insert into categories (name, slug, description) values
  ('Academics', 'academics', 'Planners and study tools for students'),
  ('Business', 'business', 'Templates and systems for entrepreneurs and nonprofits'),
  ('Health', 'health', 'Trackers and journals for chronic illness management'),
  ('Home & Garden', 'home-garden', 'Guides and planners for home cultivation')
on conflict (slug) do nothing;

-- PRODUCTS (the 5 goldmine niches — all PDF format initial launch)
insert into products (name, slug, description, price, format, category_id, published, featured)
select * from (values
  (
    'ADHD Daily Planner for College Students',
    'adhd-daily-planner-college-students',
    'Designed specifically for neurodivergent students navigating college. This 28-page hyperlinked PDF planner includes an assignment chunker that breaks large projects into micro-tasks, a Pomodoro tracker with built-in dopamine rewards, an executive function dashboard, visual schedule templates, and brain dump pages. Built to accommodate time blindness, object permanence issues, and executive dysfunction — so you can stay on top of deadlines without burning out.',
    14.99, 'PDF', (select id from categories where slug = 'academics'), true, true
  ),
  (
    'Nonprofit Grant Writing Checklist & Template Kit',
    'nonprofit-grant-writing-template-kit',
    'Stop staring at blank grant applications. This complete template kit gives small nonprofits and volunteer grant writers fill-in-the-blank templates for Letters of Inquiry, Need Statements, program budgets, and grant readiness checklists. Includes AI-assisted writing prompts to help you draft compelling narratives. Everything in editable DOCX format — no design skills needed.',
    24.99, 'PDF', (select id from categories where slug = 'business'), true, true
  ),
  (
    'Hashimoto''s Thyroid Food-Mood Tracker',
    'hashimoto-thyroid-food-mood-tracker',
    'Take control of your Hashimoto''s with a structured tracker that connects what you eat to how you feel. This 24-page PDF workbook includes a daily food and symptom log, energy and mood tracking scales, a lab results tracker to monitor TSH/T3/T4 trends over time, a flare predictor log, and a doctor visit prep sheet. Go to your appointments with data, not guesswork.',
    12.99, 'PDF', (select id from categories where slug = 'health'), true, false
  ),
  (
    'Post-Exertional Malaise (PEM) Tracker',
    'post-exertional-malaise-tracker',
    'Regain control over your energy with a data-driven pacing system designed for ME/CFS and Long COVID. This tracker includes an activity log with heart rate zone tracking, a symptom severity scale, crash duration tracker, and an automated Energy Budget calculator that helps you visualize your limits before you crash. Break the push-crash cycle with structured pacing.',
    10.99, 'PDF', (select id from categories where slug = 'health'), true, false
  ),
  (
    'Apartment Balcony Vegetable Gardening for Renters',
    'apartment-balcony-vegetable-gardening',
    'Grow your own food without losing your security deposit. This guide and planner covers container depth requirements for 20+ vegetables, a sunlight tracker for your specific balcony, no-drill vertical garden setups, weight limit calculators, and a seasonal planting calendar. Everything designed for small spaces with zero permanent modifications.',
    12.99, 'PDF', (select id from categories where slug = 'home-garden'), true, false
  )
) as v
where not exists (select 1 from products where slug = v.column2);

-- BLOG POSTS (titles from research keyword strategy — full content written with copywriting+SEO later)
insert into blog_posts (title, slug, excerpt, content, category, published, created_at) values
(
  'How to Study with ADHD in College: A System That Actually Works',
  'how-to-study-with-adhd-in-college',
  'Standard study advice fails neurodivergent students. Learn a task breakdown system, Pomodoro method, and executive function strategies built for the ADHD brain.',
  '<p>Full article coming soon.</p>',
  'Academics', true, '2026-07-17'
),
(
  'How to Write Your First Nonprofit Grant (Template Included)',
  'how-to-write-first-nonprofit-grant',
  'A step-by-step guide to writing your first grant proposal, including a fill-in-the-blank Letter of Inquiry template and grant readiness checklist.',
  '<p>Full article coming soon.</p>',
  'Business', true, '2026-07-14'
),
(
  'How to Track Hashimoto''s Flares: A Complete Guide',
  'how-to-track-hashimoto-flares',
  'Learn how to identify food triggers, track symptoms, and prepare data-driven reports for your doctor visits.',
  '<p>Full article coming soon.</p>',
  'Health', true, '2026-07-10'
),
(
  'How to Calculate Your Energy Envelope with ME/CFS',
  'how-to-calculate-energy-envelope',
  'Pacing is the only proven management strategy for ME/CFS and Long COVID. Here''s how to quantify your energy limits and prevent post-exertional crashes.',
  '<p>Full article coming soon.</p>',
  'Health', true, '2026-07-06'
),
(
  'Renter-Friendly Balcony Garden Ideas (No-Drill Setup)',
  'renter-friendly-balcony-garden-ideas',
  'Tenants, you can grow your own vegetables without losing your security deposit. Here are lease-compliant setups, container guides, and space-maximizing layouts.',
  '<p>Full article coming soon.</p>',
  'Home & Garden', true, '2026-06-29'
);
