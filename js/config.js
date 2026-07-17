const SUPABASE_URL = 'https://cjzbsqbxbaxtsficmpko.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNqemJzcWJ4YmF4dHNmaWNtcGtvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQyMzYzNjgsImV4cCI6MjA5OTgxMjM2OH0.kGkN7mA4faBClqVQ0onm8wvKt8RYGE5-i5yECbCBzL0';

const supabase = window.supabase?.createClient
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

function getProductUrl(slug) {
  return `/product.html?slug=${slug}`;
}

function formatPrice(price) {
  return `$${parseFloat(price).toFixed(2)}`;
}
