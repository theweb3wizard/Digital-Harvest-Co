// Supabase client — loaded from CDN, initialized from config
document.addEventListener('DOMContentLoaded', () => {
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
  script.onload = () => {
    window._supabase = window.supabase.createClient(
      'https://cjzbsqbxbaxtsficmpko.supabase.co',
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNqemJzcWJ4YmF4dHNmaWNtcGtvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQyMzYzNjgsImV4cCI6MjA5OTgxMjM2OH0.kGkN7mA4faBClqVQ0onm8wvKt8RYGE5-i5yECbCBzL0'
    );
    document.dispatchEvent(new Event('supabase-ready'));
  };
  document.head.appendChild(script);
});
