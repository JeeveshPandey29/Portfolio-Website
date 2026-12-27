-- =====================================================================
-- Portfolio CMS & Admin Panel — Supabase Schema + Strict RLS Security
-- =====================================================================
-- SETUP:
-- 1. Create a user in Supabase Dashboard -> Authentication -> Users
-- 2. Copy that user's UUID and replace the placeholder UUID in
--    public.is_admin() below.
-- 3. Paste and run this entire script in Supabase SQL Editor.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Admin Authorization Helper (Single place to configure your UID)
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  -- Replace the UUID below with your Supabase Auth User UID:
  SELECT auth.uid() = '84cb5980-771b-46ef-8613-5926f7bd9d44'::uuid;

  -- OPTIONAL: To REQUIRE Google Authenticator (TOTP MFA) for every write,
  -- comment out the SELECT above and uncomment the two lines below:
  -- SELECT auth.uid() = '00000000-0000-0000-0000-000000000000'::uuid
  --    AND (auth.jwt() ->> 'aal') = 'aal2';
$$;

-- ---------------------------------------------------------------------
-- 2. Tables
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.site_settings (
  key text PRIMARY KEY,
  value jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  demo_url text NOT NULL DEFAULT '',
  code_url text NOT NULL DEFAULT '',
  report_url text NOT NULL DEFAULT '',
  tags text[] NOT NULL DEFAULT '{}',
  tech text[] NOT NULL DEFAULT '{}',
  sort_order int NOT NULL DEFAULT 100,
  featured_home boolean NOT NULL DEFAULT false,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  organization text NOT NULL,
  issue_date text NOT NULL DEFAULT '',
  issue_ym text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  categories text[] NOT NULL DEFAULT '{}',
  badge text NOT NULL DEFAULT 'Cybersecurity',
  featured boolean NOT NULL DEFAULT false,
  rank int NOT NULL DEFAULT 100,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.experience (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL CHECK (kind IN ('work', 'community', 'event')),
  role text NOT NULL,
  company text NOT NULL,
  duration text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  highlights text[] NOT NULL DEFAULT '{}',
  image_url text NOT NULL DEFAULT '',
  link_url text NOT NULL DEFAULT '',
  link_label text NOT NULL DEFAULT 'LinkedIn Post',
  sort_order int NOT NULL DEFAULT 100,
  featured_home boolean NOT NULL DEFAULT false,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  excerpt text NOT NULL DEFAULT '',
  content_md text NOT NULL DEFAULT '',
  tags text[] NOT NULL DEFAULT '{}',
  read_time text NOT NULL DEFAULT '5 min read',
  published_date text NOT NULL DEFAULT '',
  featured_home boolean NOT NULL DEFAULT false,
  external_url text NOT NULL DEFAULT '',
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.labs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  url text NOT NULL DEFAULT '',
  icon text NOT NULL DEFAULT 'cpu',
  cta_label text NOT NULL DEFAULT 'Explore',
  sort_order int NOT NULL DEFAULT 100,
  featured_home boolean NOT NULL DEFAULT false,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------
-- 3. Enable Row Level Security (RLS) on Every Table
-- ---------------------------------------------------------------------
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experience    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.labs          ENABLE ROW LEVEL SECURITY;

-- Public read access (published items only; admin sees all)
CREATE POLICY "Public read site_settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Public read projects"      ON public.projects      FOR SELECT USING (published = true OR public.is_admin());
CREATE POLICY "Public read certificates"  ON public.certificates  FOR SELECT USING (published = true OR public.is_admin());
CREATE POLICY "Public read experience"    ON public.experience    FOR SELECT USING (published = true OR public.is_admin());
CREATE POLICY "Public read articles"      ON public.articles      FOR SELECT USING (published = true OR public.is_admin());
CREATE POLICY "Public read labs"          ON public.labs          FOR SELECT USING (published = true OR public.is_admin());

-- Admin-only write access (INSERT / UPDATE / DELETE)
CREATE POLICY "Admin write site_settings" ON public.site_settings FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin write projects"      ON public.projects      FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin write certificates"  ON public.certificates  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin write experience"    ON public.experience    FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin write articles"      ON public.articles      FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin write labs"          ON public.labs          FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------
-- 4. Storage Bucket for Images & Media (Public Read, Admin Write)
-- ---------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public)
VALUES ('portfolio-media', 'portfolio-media', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read portfolio media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'portfolio-media');

CREATE POLICY "Admin upload portfolio media"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'portfolio-media' AND public.is_admin());

CREATE POLICY "Admin update portfolio media"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'portfolio-media' AND public.is_admin())
  WITH CHECK (bucket_id = 'portfolio-media' AND public.is_admin());

CREATE POLICY "Admin delete portfolio media"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'portfolio-media' AND public.is_admin());

-- ---------------------------------------------------------------------
-- 5. Seed Current Portfolio Data (Safe to run once on fresh DB)
-- ---------------------------------------------------------------------
INSERT INTO public.site_settings (key, value) VALUES
('home', '{
  "status_pill": "Final year · B.Tech CSE (Cyber Security) · AI & GenAI · Open to 2027 roles & internships",
  "hero_description": "I study how systems break, then build and explain the fix. Final-year cybersecurity student actively working with AI & GenAI — with virtual internships at Palo Alto Networks, Fortinet, and Cisco, a password-strength analyzer, and a public AI & Security Lab.",
  "typed_phrases": ["Cybersecurity & AI Student", "Application Security", "GenAI & Technical Writing", "Front-End Developer"],
  "stats": [
    {"value": "8.81", "label": "CGPA"},
    {"value": "Top 15%", "label": "TryHackMe Rank"},
    {"value": "3", "label": "Security internships"},
    {"value": "2027", "label": "Graduating"}
  ],
  "security_practice": {
    "thm_rank": "Top 15%",
    "thm_meta": "1,022 events last year · 20+ rooms completed",
    "thm_url": "https://tryhackme.com/p/misterjpandey",
    "ps_status": "Starting",
    "ps_meta": "Web Security Academy — hands-on AppSec labs in progress",
    "ps_url": "https://portswigger.net/web-security"
  },
  "contact_email": "jeeveshpandeyofficial@gmail.com",
  "contact_phone": "+91 9170102069",
  "github_url": "https://github.com/JeeveshPandey29",
  "linkedin_url": "https://linkedin.com/in/jeeveshpandey"
}'::jsonb),
('about', '{
  "paragraphs": [
    "I am Jeevesh Pandey, a final-year B.Tech student in CSE (Cyber Security) at MIT ADT University, Pune. I build web products with security in mind and write about how those systems work. Coursework and virtual internships with Palo Alto Networks and Fortinet covered network security, threat analysis, and incident response. I also care about clear documentation, which is why my AI & Security Lab and articles are public.",
    "My experience includes developing tools to enhance secure data handling, conducting vulnerability assessments, and collaborating with teams to solve real-world problems. I am also skilled in app development, SQL, and building AI-powered tools that assist in day-to-day tasks.",
    "I strive to contribute to a world where technology empowers society while ensuring its security. In addition to my technical skills, I bring a creative mindset and a collaborative spirit, always ready to learn and grow in the ever-evolving tech landscape."
  ],
  "education": [
    {"degree": "B.Tech in CSE - CyberSecurity", "year": "2023 - 2027", "institution": "MIT ADT University", "description": "Bachelor of Technology in Computer Science (Cyber Security) at MIT ADT University, Pune. Final year, graduating 2027, with a CGPA of 8.81."},
    {"degree": "Senior Secondary High School", "year": "2022", "institution": "Aatreya Academy", "description": "Scored 86.4% in senior secondary from a CBSE-affiliated school in Pratapgarh, Uttar Pradesh."},
    {"degree": "Secondary High School", "year": "2020", "institution": "Aatreya Academy", "description": "Achieved 92.6% in secondary education from a CBSE-affiliated school in Pratapgarh, Uttar Pradesh."}
  ]
}'::jsonb)
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.projects (title, description, image_url, demo_url, code_url, tags, tech, sort_order, featured_home) VALUES
('Vaultifyr - Password Strength Checker', 'VAULTIFYR is a privacy-first, context-aware password strength analyzer that helps users create stronger passwords by detecting weak patterns and personal information leaks in real time.', 'images/vaultifyr.png', 'https://vaultifyr.vercel.app/', 'https://github.com/JeeveshPandey29/Vaultifyr', ARRAY['Cybersecurity','Frontend'], ARRAY['TypeScript','Tailwind CSS'], 1, true),
('Projectraa - Project Management Website', 'End-to-end project and innovation management platform built for academic hackathons, project-based learning (PBL), and real-world product development.', 'images/projectraa.png', 'https://projectraa.vercel.app/', 'https://github.com/JeeveshPandey29/Projectraa', ARRAY['Frontend','API Integration'], ARRAY['TypeScript','JavaScript','CSS'], 2, true),
('AI & Security Lab', 'A public lab featuring a Prompt Injection & Guardrail simulator, an interactive Markdown quality linter, 8 prompt engineering experiments, and a RAG & semantic search deep dive.', 'images/portfolio.png', 'genai-lab/index.html', 'genai-lab/prompt-injection-lab.html', ARRAY['AI / GenAI','Cybersecurity'], ARRAY['HTML','CSS','JavaScript','RAG'], 3, true),
('Food Lens - Website', 'A website for medical information gathering, analysis, and food prediction.', 'images/foodlens.png', 'https://food-lens.netlify.app/', '', ARRAY['Frontend'], ARRAY['HTML','CSS','JavaScript'], 4, false),
('Sunny Enterprises - Portfolio', 'A portfolio website for Sunny Enterprises, a construction company in Mumbai.', 'images/sunny.png', 'https://sunnyenterprises.info/', '', ARRAY['Frontend'], ARRAY['HTML','CSS','JavaScript'], 5, false);

INSERT INTO public.certificates (title, organization, issue_date, issue_ym, image_url, categories, badge, featured, rank) VALUES
('Cyber Security and Privacy', 'NPTEL', 'Dec 2025', '2025-12', 'images/nptel1.png', ARRAY['Cybersecurity'], 'Cybersecurity', true, 1),
('AWS Academy Graduate — Cloud Foundations', 'AWS Academy', 'Oct 2025', '2025-10', 'images/aws1.png', ARRAY['Cloud'], 'Cloud & Networking', true, 2),
('Network Security Associate Virtual Internship', 'Fortinet (AICTE / EduSkills)', 'Sep 2025', '2025-09', 'images/eduskill1.png', ARRAY['Cybersecurity'], 'Cybersecurity', true, 3),
('FCF — Getting Started in Cybersecurity 3.0', 'Fortinet Training Institute', 'Sep 2025', '2025-09', 'images/fortinet1.png', ARRAY['Cybersecurity'], 'Cybersecurity', true, 4),
('Cisco AICTE Virtual Internship Program 2025', 'Cisco Networking Academy', 'Aug 2025', '2025-08', 'images/cisco.png', ARRAY['Cybersecurity','Cloud'], 'Cybersecurity', true, 5),
('CyberSecurity Virtual Internship', 'Palo Alto Networks (AICTE / EduSkills)', 'Jun 2025', '2025-06', 'images/eduskill2.png', ARRAY['Cybersecurity'], 'Cybersecurity', true, 6),
('Network Defense Essentials (NDE)', 'EC-Council', 'Jan 2025', '2025-01', 'images/C7.png', ARRAY['Cybersecurity'], 'Cybersecurity', true, 7),
('Career Essentials in Generative AI', 'Microsoft & LinkedIn', 'Aug 2024', '2024-08', 'images/C1.png', ARRAY['AI'], 'AI / GenAI', true, 8),
('Introduction to CyberSecurity', 'Cisco Networking Academy', 'Aug 2025', '2025-08', 'images/cisco1.png', ARRAY['Cybersecurity'], 'Cybersecurity', false, 9),
('CyberSecurity Fundamentals: Apprentice', 'Palo Alto Networks', 'Jun 2025', '2025-06', 'images/palo1.png', ARRAY['Cybersecurity'], 'Cybersecurity', false, 10),
('Networking Basics', 'Cisco Networking Academy', 'Apr 2025', '2025-04', 'images/C13.png', ARRAY['Cloud'], 'Cloud & Networking', false, 11),
('Operating System Basics', 'Cisco Networking Academy', 'Apr 2025', '2025-04', 'images/C12.png', ARRAY['Cloud'], 'Cloud & Networking', false, 12),
('CyberSecurity Fundamentals', 'IBM', 'Feb 2025', '2025-02', 'images/C11.png', ARRAY['Cybersecurity'], 'Cybersecurity', false, 13),
('Introduction to Cybersecurity Essentials', 'IBM', 'Feb 2025', '2025-02', 'images/C8.png', ARRAY['Cybersecurity'], 'Cybersecurity', false, 14),
('Introduction to Cybersecurity Careers', 'IBM', 'Feb 2025', '2025-02', 'images/C10.png', ARRAY['Cybersecurity'], 'Cybersecurity', false, 15),
('CyberSecurity Architecture', 'IBM', 'Feb 2024', '2024-02', 'images/C9.png', ARRAY['Cybersecurity'], 'Cybersecurity', false, 16),
('Python Programming', 'Reliance Foundation', 'Feb 2025', '2025-02', 'images/C5.png', ARRAY['Development'], 'Development', false, 17),
('Database Management Systems (DBMS)', 'Meta via Coursera', 'Feb 2025', '2025-02', 'images/C6.png', ARRAY['Development'], 'Development', false, 18),
('Learning the JavaScript Language', 'LinkedIn Learning', 'Sep 2024', '2024-09', 'images/C4.png', ARRAY['Development'], 'Development', false, 19),
('Swift 5 Essential Training', 'LinkedIn Learning', 'Aug 2024', '2024-08', 'images/C3.png', ARRAY['Development'], 'Development', false, 20),
('Program Management for IT Professionals', 'LinkedIn Learning', 'Aug 2024', '2024-08', 'images/C2.png', ARRAY['Development'], 'Development', false, 21);

INSERT INTO public.experience (kind, role, company, duration, description, highlights, image_url, link_url, sort_order) VALUES
('work', 'Web Development Intern', 'Teachnook', 'October 2023 - December 2023', 'Developed responsive web applications using HTML, CSS, and JavaScript, implementing UI/UX designs and collaborating with the design team to create intuitive user interfaces.', '{}', '', '', 1),
('work', 'Virtual Cybersecurity Intern', 'Palo Alto Networks', 'April 2025 - June 2025', 'Virtual internship through the AICTE portal focused on cybersecurity fundamentals, including network security, threat analysis, and incident response.', '{}', '', '', 2),
('work', 'Virtual Cybersecurity Intern', 'Fortinet', 'July 2025 - September 2025', 'Virtual internship through the AICTE portal focused on network security, incident response, and Fortinet cybersecurity fundamentals (FCF).', '{}', '', '', 3),
('work', 'AICTE Virtual Intern — Cybersecurity', 'Cisco Networking Academy', '2025 (Issued Aug 2025)', 'Completed the Cisco AICTE Virtual Internship Program covering networking fundamentals, operating system basics, and core cybersecurity practices.', '{}', '', '', 4),
('community', 'Social Media Member', 'Swift Coding Club', 'July 2024 - June 2025', 'Contributed to various open-source projects, focusing on frontend improvements and documentation.', '{}', '', '', 5),
('community', 'Technical Member', 'ACES Club', 'July 2025 - Present', 'Participated in multiple sessions, workshops, and hackathons, enhancing technical skills and networking with industry professionals.', '{}', '', '', 6),
('event', 'Identity Shield Cybersecurity Summit 2026', 'MiniOrange', 'Ravet, Pune • 2026', 'Attended the IdentityShield Summit 2026 organized by miniOrange, featuring discussions on modern cyber threats, identity security, AI in cybersecurity, cloud security, threat intelligence, and enterprise resilience.', ARRAY['Cybersecurity and innovation in the age of AI','AI agent (MCP) vulnerabilities and security','ThreatOps, OSINT, and dark web monitoring'], 'images/miniorange2.jpeg', 'https://www.linkedin.com/posts/jeeveshpandey_cybersecurity-identitysecurity-miniorange-activity-7420490875383955457-fKS3', 1),
('event', 'Data Center Visit: Navi Mumbai', 'Ctrl S', 'Navi Mumbai • 2026', 'Visited CtrlS Datacenters, Asia’s highest-rated Tier IV data center, observing large-scale infrastructure, storage, backup systems, and physical security controls.', ARRAY['How DataCenters Work','Data Center and cybersecurity','Live threat detection and machine learning'], 'images/ctrls.jfif', 'https://www.linkedin.com/posts/jeeveshpandey_datacenter-learning-technology-activity-7445312809661530112-3gs2', 2);

INSERT INTO public.articles (slug, title, excerpt, tags, read_time, published_date, featured_home, external_url) VALUES
('understanding-rag', 'Understanding Retrieval-Augmented Generation (RAG)', 'How grounding LLM responses in retrieved documents reduces hallucinations, improves factual accuracy, and enables citable AI assistants.', ARRAY['GenAI','RAG'], '8 min read', 'Nov 2026', true, 'understanding-rag.html'),
('phishing-detection', 'Understanding Phishing Detection Systems', 'How modern email security systems detect phishing — from header analysis and URL scanning to ML-based classification, and why no automated system catches everything.', ARRAY['Security'], '7 min read', 'Oct 2026', true, 'phishing-detection.html'),
('tls-handshake', 'Understanding the TLS Handshake', 'A clear walkthrough of the TLS 1.3 handshake — what happens between a client and server before any application data is exchanged, and why each step matters for security.', ARRAY['Networking','Security'], '7 min read', 'Sep 2026', false, 'tls-handshake.html'),
('rest-apis', 'How REST APIs Work', 'REST explained from first principles — resources, representations, HTTP methods, statelessness, and why this architectural style became the dominant pattern for web APIs.', ARRAY['Networking','API'], '7 min read', 'Oct 2026', false, 'rest-apis.html'),
('embeddings-vector-db', 'Embeddings and Vector Databases Explained', 'What embeddings are, how models convert text into numeric vectors, and how vector databases enable fast similarity search across millions of documents.', ARRAY['GenAI','Cloud'], '8 min read', 'Oct 2026', false, 'embeddings-vector-db.html'),
('storage-types', 'Object Storage vs Block Storage vs File Storage', 'The three storage paradigms explained — how they differ in architecture, use cases, performance characteristics, and when to choose each in cloud infrastructure design.', ARRAY['Cloud'], '6 min read', 'Sep 2026', false, 'storage-types.html'),
('backup-vs-dr', 'Backup vs Disaster Recovery', 'Backup and disaster recovery are related but distinct practices. This article clarifies the difference, explains RPO and RTO, and describes when each applies.', ARRAY['Cloud','Security'], '6 min read', 'Sep 2026', false, 'backup-vs-dr.html'),
('ai-improves-docs', 'How AI Can Improve Technical Documentation', 'Where LLMs genuinely add value in documentation workflows — first drafts, terminology checks, readability scoring — and where human judgment remains irreplaceable.', ARRAY['GenAI','Writing'], '9 min read', 'Nov 2026', false, 'ai-improves-docs.html')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.labs (title, description, url, icon, cta_label, sort_order) VALUES
('Technical Documentation Showcase', 'Five professional documentation samples — installation guides, REST API docs, release notes, troubleshooting guides, and cloud backup documentation.', 'documentation/index.html', 'file-text', 'Explore docs', 1),
('AI Documentation Assistant', 'An interactive showcase of a proposed AI-assisted documentation workflow — from raw technical notes to publication-ready content with human review gates.', 'ai-assistant.html', 'zap', 'View workflow', 2),
('Documentation Quality Checker', 'A Python-based documentation linting tool with a live JavaScript demo. Validates heading hierarchy, passive voice, sentence length, and more.', 'quality-checker.html', 'check-square', 'Try the demo', 3),
('Prompt Engineering Lab', 'Eight documented GenAI prompt experiments for documentation tasks — with objectives, example inputs, output structures, and honest limitation notes.', 'prompt-lab.html', 'terminal', 'View experiments', 4),
('Prompt Injection & Guardrail Lab', 'Interactive browser-side AI security simulator. Test direct overrides, prompt extraction, indirect injection, and exfiltration payloads with toggleable OWASP LLM guardrails.', 'prompt-injection-lab.html', 'shield', 'Launch simulator', 5),
('RAG & Semantic Search Lab', 'A technical deep-dive into Retrieval-Augmented Generation — embeddings, vector databases, chunking, context injection, and how good docs improve retrieval quality.', 'rag-lab.html', 'database', 'Learn RAG', 6),
('Technical Writing Workflow', 'A full documentation lifecycle from requirement gathering to post-publication maintenance, including collaboration patterns with dev, PM, and QA teams.', 'workflow.html', 'git-branch', 'See workflow', 7),
('Documentation Style Guide', 'A concise style guide covering voice, tense, terminology, heading conventions, code formatting, warning patterns, and numbered procedures — with examples.', 'style-guide.html', 'edit-3', 'Read guide', 8);

-- ---------------------------------------------------------------------
-- 6. Safe Migration for Existing Databases
-- ---------------------------------------------------------------------
-- If you ran this schema before the featured_home columns were added,
-- run the three lines below in Supabase SQL Editor (safe to run multiple times):

ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS featured_home boolean NOT NULL DEFAULT false;

ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS report_url text NOT NULL DEFAULT '';

ALTER TABLE public.experience
  ADD COLUMN IF NOT EXISTS featured_home boolean NOT NULL DEFAULT false;

ALTER TABLE public.labs
  ADD COLUMN IF NOT EXISTS featured_home boolean NOT NULL DEFAULT false;
