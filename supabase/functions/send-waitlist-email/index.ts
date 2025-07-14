import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface WaitlistEmailRequest {
  facilityName: string;
  facilityType: string;
  contactName: string;
  email: string;
  phone: string;
  location: string;
  message?: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      {
        status: 405,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }

  try {
    const waitlistData: WaitlistEmailRequest = await req.json();

    const emailResponse = await resend.emails.send({
      from: "Medinex Waitlist <onboarding@resend.dev>",
      to: ["Medinexng@gmail.com"],
      subject: `New Waitlist Submission - ${waitlistData.facilityName}`,
      html: `
        <h1>New Waitlist Submission</h1>
        <h2>Facility Information</h2>
        <p><strong>Facility Name:</strong> ${waitlistData.facilityName}</p>
        <p><strong>Facility Type:</strong> ${waitlistData.facilityType}</p>
        <p><strong>Location:</strong> ${waitlistData.location}</p>
        
        <h2>Contact Information</h2>
        <p><strong>Contact Person:</strong> ${waitlistData.contactName}</p>
        <p><strong>Email:</strong> ${waitlistData.email}</p>
        <p><strong>Phone:</strong> ${waitlistData.phone}</p>
        
        ${waitlistData.message ? `
        <h2>Additional Information</h2>
        <p>${waitlistData.message}</p>
        ` : ''}
        
        <hr>
        <p><em>This submission was received through the Medinex waitlist form.</em></p>
      `,
    });

    console.log("Waitlist email sent successfully:", emailResponse);

    return new Response(JSON.stringify(emailResponse), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error in send-waitlist-email function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);