-- Digital Harvest Co. — Database Schema
-- Run this in Supabase SQL Editor

-- 1. PRODUCTS
create table products (
  id bigint generated always as identity primary key,
  name text not null,
  slug text not null unique,
  description text not null,
  price decimal(10,2) not null,
  compare_at_price decimal(10,2),
  file_path text not null,
  image_url text,
  category_id bigint references categories(id),
  published boolean default false,
  featured boolean default false,
  paddle_product_id text,
  created_at timestamptz default now()
);

-- 2. CATEGORIES
create table categories (
  id bigint generated always as identity primary key,
  name text not null,
  slug text not null unique,
  description text
);

-- 3. CUSTOMERS
create table customers (
  id uuid default gen_random_uuid() primary key,
  email text not null unique,
  name text,
  created_at timestamptz default now()
);

-- 4. ORDERS
create table orders (
  id bigint generated always as identity primary key,
  customer_id uuid references customers(id),
  product_id bigint references products(id),
  paddle_order_id text unique,
  amount decimal(10,2) not null,
  currency text default 'USD',
  status text default 'completed' check (status in ('pending','completed','refunded')),
  created_at timestamptz default now()
);

-- 5. SUBSCRIBERS (email list)
create table subscribers (
  id bigint generated always as identity primary key,
  email text not null unique,
  unsubscribed boolean default false,
  created_at timestamptz default now()
);

-- ========== INDEXES ==========
create index idx_products_slug on products(slug);
create index idx_products_published on products(published);
create index idx_products_category on products(category_id);
create index idx_orders_customer on orders(customer_id);
create index idx_orders_paddle on orders(paddle_order_id);

-- ========== ROW LEVEL SECURITY ==========
alter table products enable row level security;
alter table categories enable row level security;
alter table orders enable row level security;
alter table customers enable row level security;
alter table subscribers enable row level security;

-- Anyone can read published products
create policy "Products are publicly readable"
  on products for select
  using (published = true);

-- Anyone can read categories
create policy "Categories are publicly readable"
  on categories for select
  to anon
  using (true);

-- Customers can only read their own orders
create policy "Customers can read own orders"
  on orders for select
  using (auth.jwt() ->> 'email' = (
    select email from customers where id = customer_id
  ));

-- Customers can only read their own profile
create policy "Customers can read own profile"
  on customers for select
  using (auth.jwt() ->> 'email' = email);

-- Insert into subscribers is allowed (email capture form)
create policy "Anyone can subscribe"
  on subscribers for insert
  to anon
  with check (true);

-- ========== SEED DATA ==========
insert into categories (name, slug, description) values
  ('Baking', 'baking', 'Digital logs and trackers for home bakers'),
  ('Productivity', 'productivity', 'Planners and systems for entrepreneurs'),
  ('Crafts', 'crafts', 'Inventory and project trackers for makers');

insert into products (name, slug, description, price, file_path, image_url, category_id, published, featured, paddle_product_id) values
  (
    'Sourdough Artisan''s Baking Log & Starter Tracker',
    'sourdough-baking-log',
    'Track hydration percentages, ambient temperature, bulk fermentation timing, starter feedings, and more. 18 pages of structured logs, troubleshooting cheat sheet, and conversion charts — printable and tablet-ready.',
    8.00,
    '/downloads/sourdough-baking-log.pdf',
    '/images/products/sourdough-log.jpg',
    (select id from categories where slug = 'baking'),
    true,
    true,
    'pri_sourdough_001'
  ),
  (
    'ADHD Entrepreneur Focus OS',
    'adhd-entrepreneur-focus-os',
    'A workflow system for solopreneurs with ADHD. Priority matrix dashboards, close-the-loop checklists, and dopamine-friendly micro-steps to reduce overwhelm and get things done.',
    14.00,
    '/downloads/adhd-focus-os.pdf',
    '/images/products/adhd-os.jpg',
    (select id from categories where slug = 'productivity'),
    true,
    true,
    'pri_adhd_001'
  ),
  (
    'Jewelry Maker''s Inventory & Costing Tracker',
    'jewelry-inventory-tracker',
    'Automated Google Sheets tracker for jewelry designers. Track material costs per piece, bead inventory, profit margins, and supplier info. Know exactly what every piece costs to make.',
    19.00,
    '/downloads/jewelry-inventory-tracker.pdf',
    '/images/products/jewelry-tracker.jpg',
    (select id from categories where slug = 'crafts'),
    true,
    false,
    'pri_jewelry_001'
  );
