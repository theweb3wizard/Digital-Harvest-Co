import { serve } from "https://deno.land/std@0.208.0/http/server.ts";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const PADDLE_WEBHOOK_SECRET = Deno.env.get("PADDLE_WEBHOOK_SECRET")!;

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

serve(async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    const body = await req.json();

    // Verify Paddle signature
    const signature = req.headers.get("paddle-signature");
    if (!verifyPaddleSignature(body, signature, PADDLE_WEBHOOK_SECRET)) {
      return new Response("Invalid signature", { status: 401 });
    }

    const eventType = body.event_type;

    // Handle completed purchase
    if (eventType === "transaction.completed") {
      const data = body.data;
      const email = data.customer.email;
      const name = data.customer.name;
      const amount = data.details?.totals?.subtotal
        ? parseFloat(data.details.totals.subtotal) / 100
        : 0;
      const paddleOrderId = data.id;
      const productSlug = data.items?.[0]?.product?.custom_data?.slug;

      if (!email || !paddleOrderId || !productSlug) {
        return new Response("Missing required fields", { status: 400 });
      }

      // Upsert customer
      const { data: customer } = await supabase
        .from("customers")
        .upsert({ email, name }, { onConflict: "email", ignoreDuplicates: false })
        .select("id")
        .single();

      // Get product
      const { data: product } = await supabase
        .from("products")
        .select("id")
        .eq("slug", productSlug)
        .single();

      if (customer && product) {
        // Create order
        await supabase.from("orders").upsert({
          customer_id: customer.id,
          product_id: product.id,
          paddle_order_id: paddleOrderId,
          amount,
          status: "completed",
        }, { onConflict: "paddle_order_id" });
      }
    }

    // Handle refund
    if (eventType === "transaction.refunded" || eventType === "transaction.reversed") {
      const paddleOrderId = body.data?.id;
      if (paddleOrderId) {
        await supabase
          .from("orders")
          .update({ status: "refunded" })
          .eq("paddle_order_id", paddleOrderId);
      }
    }

    return new Response("OK", { status: 200 });
  } catch (err) {
    console.error("Webhook error:", err);
    return new Response("Internal error", { status: 500 });
  }
});

function verifyPaddleSignature(
  body: unknown,
  signature: string | null,
  secret: string
): boolean {
  if (!signature) return false;
  try {
    const encoder = new TextEncoder();
    const key = encoder.encode(secret);
    const ts = (body as Record<string, unknown>).timestamp as string;
    const payload = `${ts}:${JSON.stringify((body as Record<string, unknown>).data || body)}`;
    const expected = crypto.subtle
      .importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"])
      .then((k: CryptoKey) => crypto.subtle.sign("HMAC", k, encoder.encode(payload)))
      .then((sig: ArrayBuffer) => {
        const hex = Array.from(new Uint8Array(sig))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
        return hex === signature;
      });
    return expected;
  } catch {
    return false;
  }
}
