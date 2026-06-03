## Problem

The Contact page's "Send Message" first inserts into a `contacts` table, then calls the `send-contact-email` edge function. The insert is failing (likely RLS blocks anonymous inserts, or the table is missing), which triggers the red "Error sending message" toast — even though the email function itself works fine (the Book a Demo form uses the same pattern without a DB write and works).

## Fix

Update `src/pages/Contact.tsx`:
- Remove the `supabase.from('contacts').insert(...)` step entirely.
- Submit the form directly via `supabase.functions.invoke('send-contact-email', { body: formData })` (mirrors the working BookDemo flow).
- Show success toast on a clean response, error toast only on actual invocation failure.

No backend, schema, or design changes. Email destination (`medinexng@gmail.com`) is unchanged — it's already configured in the `send-contact-email` edge function.

## Why not "fix the table"

The contact submissions don't need to be stored — the requirement was simply to email them to `medinexng@gmail.com`. Dropping the DB write removes the failure point with no loss of functionality.
