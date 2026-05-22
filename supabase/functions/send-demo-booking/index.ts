import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface DemoBookingRequest {
  name: string;
  email: string;
  phone: string;
  facilityName?: string;
  role?: string;
  date: string;
  time: string;
  message?: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }

  try {
    const data: DemoBookingRequest = await req.json();

    const emailResponse = await resend.emails.send({
      from: "Medinex Demo <onboarding@resend.dev>",
      to: ["Medinexng@gmail.com"],
      subject: `Demo Booking - ${data.name}${data.facilityName ? ` (${data.facilityName})` : ""}`,
      html: `
        <h1>New Demo Booking</h1>
        <h2>Contact</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        ${data.role ? `<p><strong>Role:</strong> ${data.role}</p>` : ""}
        ${data.facilityName ? `<p><strong>Facility:</strong> ${data.facilityName}</p>` : ""}
        <h2>Preferred Schedule</h2>
        <p><strong>Date:</strong> ${data.date}</p>
        <p><strong>Time:</strong> ${data.time}</p>
        ${data.message ? `<h2>Notes</h2><p>${data.message}</p>` : ""}
        <hr>
        <p><em>Submitted via the Medinex Book a Demo form.</em></p>
      `,
    });

    console.log("Demo booking email sent:", emailResponse);
    return new Response(JSON.stringify(emailResponse), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("send-demo-booking error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }
};

serve(handler);
