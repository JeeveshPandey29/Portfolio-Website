# Technical Reports

Place PDF, DOCX, or Markdown technical reports in this folder if you want to host them directly via GitHub + Netlify.

### First-time database column (one-time in Supabase SQL Editor)
```sql
ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS report_url text NOT NULL DEFAULT '';
```

### Option A — Upload from Admin Panel (recommended)
1. Open `/admin.html` → **Projects**.
2. Click **Edit** on an existing project (to attach a PDF beside its **Demo** and **Code** buttons) OR click **Add Project** (for a standalone report, tag it `Technical Report`).
3. Under the separate **Technical Report / PDF (upload or URL)** field, upload your `.pdf`, `.doc`, `.docx`, or `.md` report (stored in Supabase Storage).
4. Click **Save** — it appears as a **Report (PDF)** button right beside that project's **Demo** & **Code** buttons, AND inside the **Technical Report Writing** section on both the **Homepage** and **`/projects#technical-reports`**.

### Option B — Upload directly to this folder
1. Put your file here (for example: `reports/vaultifyr-report.pdf`).
2. In `/admin.html` → **Projects**, paste `reports/vaultifyr-report.pdf` into **Technical Report / PDF (upload or URL)** and click **Save**.
