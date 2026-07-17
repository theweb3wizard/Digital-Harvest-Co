export interface Category {
  id: number
  name: string
  slug: string
  description: string | null
}

export interface Product {
  id: number
  name: string
  slug: string
  description: string
  price: number
  compare_at_price: number | null
  image_storage_path: string | null
  category_id: number | null
  category: Category | null
  format: string | null
  published: boolean
  featured: boolean
  paddle_price_id: string | null
  created_at: string
}

export interface BlogPost {
  id: number
  title: string
  slug: string
  excerpt: string
  content: string
  category: string
  published: boolean
  featured_image: string | null
  created_at: string
}

export interface Customer {
  id: string
  email: string
  name: string | null
  created_at: string
}

export interface Order {
  id: number
  customer_id: string
  product_id: number
  paddle_order_id: string
  amount: number
  currency: string
  status: 'completed' | 'refunded' | 'pending'
  created_at: string
  product: Pick<Product, 'name' | 'slug' | 'image_storage_path'> | null
}

export interface Subscriber {
  id: number
  email: string
  unsubscribed: boolean
  created_at: string
}
