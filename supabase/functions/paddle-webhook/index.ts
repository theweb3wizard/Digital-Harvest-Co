import { serve } from "https://deno.land/std@0.208.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

interface PaddleWebhookPayload {
  event_type: string;
  data: {
    id: string;
    items: Array<{
      price: { id: string };
      product: { id: string };
    }>;
    customer: {
      email: string;
      name: string | null;
    };
    details: {
      line_items: Array<{
        price: { id: string };
        product: { id: string };
        total: string;
      }>;
    };
    currency_code: string;
    total: string;
    status: string;
  };
}

serve(async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    const webhookSecret = Deno.env.get("PADDLE_WEBHOOK_SECRET");
    if (!webhookSecret) {
      throw new Error("PADDLE_WEBHOOK_SECRET not set");
    }

    const rawBody = await req.text();
    const signature = req.headers.get("paddle-signature") || "";

    const isValid = validateWebhookSignature(rawBody, signature, webhookSecret);
    if (!isValid) {
      return new Response("Invalid signature", { status: 401 });
    }

    const payload: PaddleWebhookPayload = JSON.parse(rawBody);

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    switch (payload.event_type) {
      case "transaction.completed": {
        const transaction = payload.data;
        const customerEmail = transaction.customer.email;
        const customerName = transaction.customer.name;

        let { data: customer } = await supabase
          .from("customers")
          .select("id")
          .eq("email", customerEmail)
          .single();

        if (!customer) {
          const { data: newCustomer } = await supabase
            .from("customers")
            .insert({ email: customerEmail, name: customerName })
            .select("id")
            .single();
          customer = newCustomer;
        }

        if (!customer) throw new Error("Failed to create/find customer");

        for (const item of transaction.details.line_items) {
          const { data: product } = await supabase
            .from("products")
            .select("id")
            .eq("paddle_price_id", item.price.id)
            .single();

          if (!product) {
            console.warn(`No product found for price ID: ${item.price.id}`);
            continue;
          }

          const { error: orderError } = await supabase.from("orders").insert({
            customer_id: customer.id,
            product_id: product.id,
            paddle_order_id: transaction.id,
            amount: parseFloat(item.total),
            currency: transaction.currency_code,
            status: "completed",
          });

          if (orderError) {
            console.error("Order insert error:", orderError);
          }
        }
        break;
      }

      case "transaction.updated":
      case "transaction.refunded": {
        const { error: refundError } = await supabase
          .from("orders")
          .update({ status: "refunded" })
          .eq("paddle_order_id", payload.data.id);

        if (refundError) {
          console.error("Refund update error:", refundError);
        }
        break;
      }
    }

    return new Response(JSON.stringify({ ok: true }), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    });
  } catch (err) {
    console.error("Webhook error:", err);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      headers: { "Content-Type": "application/json" },
      status: 500,
    });
  }
});

function validateWebhookSignature(
  rawBody: string,
  signatureHeader: string,
  secret: string
): boolean {
  try {
    const parts = signatureHeader.split(";");
    const ts = parts.find((p) => p.startsWith("ts="))?.split("=")[1];
    const h1 = parts.find((p) => p.startsWith("h1="))?.split("=")[1];
    if (!ts || !h1) return false;

    const signedPayload = `${ts}:${rawBody}`;
    const encoder = new TextEncoder();
    const keyData = encoder.encode(secret);
    const messageData = encoder.encode(signedPayload);

    return crypto.subtle
      .importKey("raw", keyData, { name: "HMAC", hash: "SHA-256" }, false, [
        "verify",
      ])
      .then((key) =>
        crypto.subtle.verify("HMAC", key, hexToBuffer(h1), messageData)
      )
      .catch(() => false);
  } catch {
    return false;
  }
}

function hexToBuffer(hex: string): ArrayBuffer {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.substring(i, i + 2), 16);
  }
  return bytes.buffer;
}
