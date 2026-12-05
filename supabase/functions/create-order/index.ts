import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface OrderItemInput {
  product_id: string;
  quantity: number;
}

interface CreateOrderRequest {
  customer_name: string;
  email: string;
  phone: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  state: string;
  pincode: string;
  payment_method: string;
  payment_reference?: string;
  items: OrderItemInput[];
}

const PAYMENT_METHODS = ["upi", "online", "cod"];
const VALID_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim",
  "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
  "West Bengal", "Delhi", "Jammu and Kashmir", "Ladakh", "Puducherry",
  "Chandigarh", "Andaman and Nicobar Islands", "Dadra and Nagar Haveli and Daman and Diu", "Lakshadweep",
];

function validatePincode(pin: string): boolean {
  return /^\d{6}$/.test(pin);
}

function validatePhone(phone: string): boolean {
  return /^[6-9]\d{9}$/.test(phone.replace(/\s|-/g, ""));
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function generateOrderNumber(): string {
  const prefix = "DM";
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, "0");
  return `${prefix}${timestamp}${random}`;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' })[character] || character);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const body: CreateOrderRequest = await req.json();

    // Validate required fields
    const requiredFields: (keyof CreateOrderRequest)[] = [
      "customer_name", "email", "phone", "address_line1", "city", "state", "pincode", "payment_method", "items",
    ];
    for (const field of requiredFields) {
      if (!body[field] || (typeof body[field] === "string" && (body[field] as string).trim() === "")) {
        return new Response(
          JSON.stringify({ error: `Missing required field: ${field}` }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      }
    }

    // Validate items
    if (!Array.isArray(body.items) || body.items.length === 0) {
      return new Response(
        JSON.stringify({ error: "Order must contain at least one item" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    for (const item of body.items) {
      if (!item.product_id || typeof item.quantity !== "number" || item.quantity < 1 || item.quantity > 99) {
        return new Response(
          JSON.stringify({ error: "Invalid item in order" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      }
    }

    // Validate payment method
    if (!PAYMENT_METHODS.includes(body.payment_method)) {
      return new Response(
        JSON.stringify({ error: "Invalid payment method" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    if (body.payment_method !== "cod" && (!body.payment_reference || body.payment_reference.trim().length < 4 || body.payment_reference.trim().length > 120)) {
      return new Response(
        JSON.stringify({ error: "Enter the UPI or payment reference after completing payment" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    // Validate email
    if (!validateEmail(body.email)) {
      return new Response(
        JSON.stringify({ error: "Invalid email address" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    // Validate phone
    if (!validatePhone(body.phone)) {
      return new Response(
        JSON.stringify({ error: "Invalid phone number. Must be a valid 10-digit Indian mobile number" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    // Validate pincode
    if (!validatePincode(body.pincode)) {
      return new Response(
        JSON.stringify({ error: "Invalid pincode. Must be a 6-digit number" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    // Validate state
    if (!VALID_STATES.includes(body.state)) {
      return new Response(
        JSON.stringify({ error: "Invalid state" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    const supabase = createClient(supabaseUrl, supabaseKey);

    const { data: storeSettings } = await supabase
      .from("store_settings")
      .select("minimum_order_quantity, free_shipping_threshold, shipping_fee")
      .eq("id", 1)
      .maybeSingle();
    const minimumQuantity = Math.max(1, Number(storeSettings?.minimum_order_quantity || 30));
    const freeShippingThreshold = Math.max(0, Number(storeSettings?.free_shipping_threshold || 450));
    const shippingFee = Math.max(0, Number(storeSettings?.shipping_fee || 50));

    // Fetch all product IDs from the order
    const productIds = body.items.map((item) => item.product_id);
    const { data: products, error: productsError } = await supabase
      .from("products")
      .select("id, name, price, stock, is_active")
      .in("id", productIds);

    if (productsError) {
      return new Response(
        JSON.stringify({ error: "Failed to validate products" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    if (!products || products.length !== productIds.length) {
      return new Response(
        JSON.stringify({ error: "One or more products not found" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    // Validate stock and compute total server-side
    let totalAmount = 0;
    const orderItems: { product_id: string; product_name: string; quantity: number; unit_price: number }[] = [];

    for (const item of body.items) {
      const product = products.find((p) => p.id === item.product_id);
      if (!product) {
        return new Response(
          JSON.stringify({ error: `Product not found: ${item.product_id}` }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      }
      if (item.quantity < minimumQuantity) {
        return new Response(
          JSON.stringify({ error: `Each product must be ordered in quantities of at least ${minimumQuantity} pieces` }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      }
      if (!product.is_active) {
        return new Response(
          JSON.stringify({ error: `Product not available: ${product.name}` }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      }
      if (product.stock < item.quantity) {
        return new Response(
          JSON.stringify({ error: `Insufficient stock for ${product.name}. Available: ${product.stock}` }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      }

      const unitPrice = Number(product.price);
      totalAmount += unitPrice * item.quantity;
      orderItems.push({
        product_id: product.id,
        product_name: product.name,
        quantity: item.quantity,
        unit_price: unitPrice,
      });
    }

    totalAmount = Math.round(totalAmount * 100) / 100;
    const shippingAmount = totalAmount >= freeShippingThreshold ? 0 : shippingFee;
    const finalTotal = Math.round((totalAmount + shippingAmount) * 100) / 100;

    const orderNumber = generateOrderNumber();

    // Create the order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        order_number: orderNumber,
        customer_name: body.customer_name.trim(),
        email: body.email.trim().toLowerCase(),
        phone: body.phone.trim(),
        address_line1: body.address_line1.trim(),
        address_line2: body.address_line2?.trim() || null,
        city: body.city.trim(),
        state: body.state,
        pincode: body.pincode.trim(),
        payment_method: body.payment_method,
        payment_reference: body.payment_reference?.trim() || null,
        payment_status: body.payment_method === "cod" ? "cod_pending" : "submitted",
        subtotal_amount: totalAmount,
        shipping_amount: shippingAmount,
        free_shipping_threshold: freeShippingThreshold,
        total_amount: finalTotal,
        status: "pending",
      })
      .select()
      .single();

    if (orderError || !order) {
      return new Response(
        JSON.stringify({ error: "Failed to create order" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    // Create order items
    const orderItemsInsert = orderItems.map((item) => ({
      order_id: order.id,
      product_id: item.product_id,
      product_name: item.product_name,
      quantity: item.quantity,
      unit_price: item.unit_price,
    }));

    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(orderItemsInsert);

    if (itemsError) {
      return new Response(
        JSON.stringify({ error: "Failed to create order items" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    // Decrement stock for each product
    for (const item of body.items) {
      const product = products.find((p) => p.id === item.product_id)!;
      const newStock = product.stock - item.quantity;
      await supabase
        .from("products")
        .update({ stock: newStock })
        .eq("id", item.product_id);
    }

    let emailStatus = "not_configured";
    const resendKey = Deno.env.get("RESEND_API_KEY");
    const emailFrom = Deno.env.get("EMAIL_FROM");
    if (resendKey && emailFrom) {
      try {
        const itemRows = orderItems.map((item) => `<tr><td style="padding:8px 0">${escapeHtml(item.product_name)} × ${item.quantity}</td><td style="padding:8px 0;text-align:right">₹${(item.unit_price * item.quantity).toFixed(2)}</td></tr>`).join("");
        const emailResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from: emailFrom,
            to: [body.email.trim().toLowerCase()],
            subject: `Your Bamboo Root order ${orderNumber} is confirmed`,
            html: `<div style="font-family:Arial,sans-serif;color:#1d4530;max-width:560px;margin:auto"><h1 style="font-size:26px">Thank you for your order</h1><p>Hi ${escapeHtml(body.customer_name.trim())},</p><p>We received your Bamboo Root order <strong>${orderNumber}</strong>. We will keep you updated as it moves forward.</p><table style="width:100%;border-collapse:collapse;margin:24px 0;border-top:1px solid #e8e2d5;border-bottom:1px solid #e8e2d5">${itemRows}<tr><td style="padding:12px 0;font-weight:bold">Total</td><td style="padding:12px 0;text-align:right;font-weight:bold">₹${finalTotal.toFixed(2)}</td></tr></table><p>Payment: ${body.payment_method === "cod" ? "Cash on Delivery" : "Payment reference submitted for verification"}</p><p style="color:#66756b">Thank you for choosing a cleaner, more natural brushing routine.</p></div>`,
          }),
        });
        emailStatus = emailResponse.ok ? "sent" : "failed";
      } catch {
        emailStatus = "failed";
      }
    }

    await supabase.from("orders").update({ email_status: emailStatus }).eq("id", order.id);

    let whatsappStatus = "not_configured";
    const whatsappToken = Deno.env.get("WHATSAPP_ACCESS_TOKEN");
    const whatsappPhoneNumberId = Deno.env.get("WHATSAPP_PHONE_NUMBER_ID");
    const whatsappRecipient = Deno.env.get("WHATSAPP_RECIPIENT") || "94933020083";
    if (whatsappToken && whatsappPhoneNumberId) {
      const itemSummary = orderItems.map((item) => `${item.product_name} x${item.quantity}`).join(", ");
      const message = [
        "New Bamboo Root order",
        `Order: ${orderNumber}`,
        `Customer: ${body.customer_name.trim()}`,
        `Phone: ${body.phone.trim()}`,
        `Email: ${body.email.trim().toLowerCase()}`,
        `Items: ${itemSummary}`,
        `Subtotal: ₹${totalAmount.toFixed(2)}`,
        `Shipping: ${shippingAmount === 0 ? "Free" : `₹${shippingAmount.toFixed(2)}`}`,
        `Total: ₹${finalTotal.toFixed(2)}`,
        `Payment: ${body.payment_method === "cod" ? "Cash on Delivery" : `UPI reference ${body.payment_reference?.trim()}`}`,
        `Delivery: ${body.address_line1.trim()}, ${body.city.trim()}, ${body.state}, ${body.pincode.trim()}`,
      ].join("\\n");
      const whatsappResponse = await fetch(`https://graph.facebook.com/v20.0/${whatsappPhoneNumberId}/messages`, {
        method: "POST",
        headers: { Authorization: `Bearer ${whatsappToken}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: whatsappRecipient,
          type: "text",
          text: { body: message },
        }),
      });
      whatsappStatus = whatsappResponse.ok ? "sent" : "failed";
    }

    return new Response(
      JSON.stringify({
        order_number: orderNumber,
        order_id: order.id,
        subtotal_amount: totalAmount,
        shipping_amount: shippingAmount,
        free_shipping_threshold: freeShippingThreshold,
        total_amount: finalTotal,
        status: "pending",
        payment_status: body.payment_method === "cod" ? "cod_pending" : "submitted",
        email_status: emailStatus,
        whatsapp_status: whatsappStatus,
        whatsapp_recipient: whatsappRecipient,
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message || "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
