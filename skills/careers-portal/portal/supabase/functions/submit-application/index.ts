// submit-application: saves an application and its CV in the company's Notion.
// Used only when settings.cv_storage = 'notion'. Deploy as a Lovable Cloud /
// Supabase Edge Function. Secrets (set in Lovable, never in code or chat):
//   NOTION_API_KEY        the company's Notion connection secret
//   NOTION_DATABASE_ID    the Applications database's ID
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by the platform.
//
// Flow: check the job is open -> upload the CV to Notion -> create one row in
// the Applications database with the CV attached. Nothing is stored in
// Lovable Cloud. See ../../../../reference/notion-storage.md.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const NOTION = "https://api.notion.com/v1";
const NOTION_VERSION = "2022-06-28";
const MAX_BYTES = 5 * 1024 * 1024; // Notion free plan limit per file
const TYPES: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
const text = (s: string, max = 2000) => [{ type: "text", text: { content: s.slice(0, max) } }];

async function notion(path: string, init: RequestInit) {
  const res = await fetch(`${NOTION}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${Deno.env.get("NOTION_API_KEY")}`,
      "Notion-Version": NOTION_VERSION,
      ...(init.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(init.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Notion ${path}: ${res.status} ${data.code ?? ""} ${data.message ?? ""}`);
  return data;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply(405, { error: "Use POST" });

  try {
    const form = await req.formData();
    const get = (k: string) => String(form.get(k) ?? "").trim();
    const jobId = get("job_id"), applicationId = get("application_id");
    const name = get("full_name"), email = get("email"), phone = get("phone");
    const note = get("cover_note"), consentText = get("consent_text");
    const cv = form.get("cv");

    // Validate (the page checks too; the server must not trust it).
    if (get("website")) return reply(200, { ok: true }); // spam trap
    if (!name || name.length > 200) return reply(400, { error: "Enter your full name." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply(400, { error: "Enter a valid email address." });
    if (!consentText) return reply(400, { error: "Consent is required." });
    if (!(cv instanceof File)) return reply(400, { error: "Add your CV." });
    const ext = (cv.name.split(".").pop() || "").toLowerCase();
    if (!TYPES[ext]) return reply(400, { error: "Upload a PDF or Word file." });
    if (cv.size > MAX_BYTES) return reply(400, { error: "Your CV must be 5 MB or smaller." });
    if (!/^[0-9a-f-]{36}$/i.test(applicationId)) return reply(400, { error: "Invalid request." });

    // The job must exist and be open.
    const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: job } = await db.from("jobs").select("id,title,status,closes_on").eq("id", jobId).maybeSingle();
    const today = new Date().toISOString().slice(0, 10);
    if (!job || job.status !== "open" || (job.closes_on && job.closes_on < today)) {
      return reply(409, { error: "This role is no longer open." });
    }

    // 1. Create a file upload, 2. send the CV, 3. create the Applications row.
    const filename = cv.name.slice(0, 200);
    const upload = await notion("/file_uploads", {
      method: "POST",
      body: JSON.stringify({ mode: "single_part", filename, content_type: TYPES[ext] }),
    });
    const part = new FormData();
    part.append("file", new File([await cv.arrayBuffer()], filename, { type: TYPES[ext] }));
    await notion(`/file_uploads/${upload.id}/send`, { method: "POST", body: part });

    await notion("/pages", {
      method: "POST",
      body: JSON.stringify({
        parent: { database_id: Deno.env.get("NOTION_DATABASE_ID") },
        properties: {
          "Name": { title: text(name, 200) },
          "Email": { email },
          "Phone": { phone_number: phone || null },
          "Job": { rich_text: text(job.title, 200) },
          "Job ID": { rich_text: text(job.id) },
          "Application ID": { rich_text: text(applicationId) },
          "Status": { select: { name: "New" } },
          "Consent": { checkbox: true },
          "Consent text": { rich_text: text(consentText) },
          "Cover note": { rich_text: text(note) },
          "Applied on": { date: { start: new Date().toISOString() } },
          "CV": { files: [{ type: "file_upload", file_upload: { id: upload.id }, name: filename }] },
        },
      }),
    });

    return reply(200, { ok: true });
  } catch (err) {
    console.error(err); // shows in the function logs; never returned to the visitor
    return reply(502, { error: "Your application wasn't sent. Please try again." });
  }
});
