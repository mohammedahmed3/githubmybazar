import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.75.1";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY") ?? "";
const FROM_EMAIL = Deno.env.get("FROM_EMAIL") ?? "no-reply@bigbazzaar.com";
const SITE_URL = Deno.env.get("SITE_URL") ?? "http://localhost:5173";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SERVICE_ROLE_KEY") ?? "";

const buildEmail = (firstName: string, emailType: string) => {
  const safeName = firstName?.trim() || "there";
  const subject = emailType === "welcome"
    ? "Welcome to Big Bazzaar"
    : "Confirm your Big Bazzaar account";
  const headline = emailType === "welcome"
    ? "Welcome to Big Bazzaar!"
    : "Confirm your email to finish signup";
  const actionLabel = emailType === "welcome" ? "Go to your account" : "Sign in";
  const actionUrl = `${SITE_URL}/login`;

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111;">
      <h2 style="margin: 0 0 16px 0;">${headline}</h2>
      <p style="margin: 0 0 12px 0;">Hi ${safeName},</p>
      <p style="margin: 0 0 16px 0;">
        ${emailType === "welcome"
          ? "Your account is ready. You can sign in any time to start shopping."
          : "Please confirm your email address to finish setting up your account."}
      </p>
      <a href="${actionUrl}" style="display: inline-block; padding: 12px 18px; background: #2563eb; color: #fff; text-decoration: none; border-radius: 6px;">
        ${actionLabel}
      </a>
      <p style="margin: 20px 0 0 0; font-size: 12px; color: #666;">
        If you did not sign up, you can ignore this email.
      </p>
    </div>
  `;

  return { subject, html };
};

serve(async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  let payload: {
    email?: string;
    firstName?: string;
    userId?: string;
    type?: string;
    resend?: boolean;
  };

  try {
    payload = await req.json();
  } catch (_error) {
    return new Response("Invalid JSON body", { status: 400 });
  }

  const email = payload.email?.trim();
  if (!email) {
    return new Response("Email is required", { status: 400 });
  }

  const emailType = payload.type?.trim() || "confirmation";
  const { subject, html } = buildEmail(payload.firstName || "", emailType);

  let sendStatus = "sent";
  let sendError = "";

  if (!RESEND_API_KEY) {
    sendStatus = "failed";
    sendError = "RESEND_API_KEY is not set.";
  } else {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: email,
        subject,
        html,
      }),
    });

    if (!response.ok) {
      sendStatus = "failed";
      sendError = await response.text();
    }
  }

  if (SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY) {
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    await supabase.from("email_logs").insert([{
      user_id: payload.userId ?? null,
      email,
      type: emailType,
      status: sendStatus,
      error: sendError || null,
      payload: {
        firstName: payload.firstName ?? null,
        resend: payload.resend ?? false,
      },
    }]);
  }

  return new Response(
    JSON.stringify({ status: sendStatus, error: sendError || null }),
    { status: sendStatus === "sent" ? 200 : 500, headers: { "Content-Type": "application/json" } },
  );
});
