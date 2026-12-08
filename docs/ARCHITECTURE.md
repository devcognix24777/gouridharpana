# Architecture

## Phase 1 (current): static site

```
Browser ── GitHub Pages (static HTML/CSS/JS in out/)
              ▲
              │ build (next build, output: 'export')
GitHub repo: main ── content/*.json, content/blog/*.md ◄── Pages CMS (academy edits via GitHub login)
              │
              └── GitHub Actions: build → push out/ to gh-pages (or deploy-pages)
```

- **Framework:** Next.js App Router with `output: 'export'`, `basePath: '/gouridharpana'`, `trailingSlash: true`, unoptimised images. Every route is pre-rendered at build time with `generateStaticParams`.
- **Routing:** `app/[locale]/…` for `en`, `ml`, `hi`. `public/index.html` redirects `/` to `/en/`. `app/[locale]/layout.tsx` is the root layout (sets `<html lang>`).
- **Content:** imported at build time from `content/` (`lib/site.ts`, `lib/blog.ts`). Markdown is parsed with `gray-matter` + `marked`. Empty collections render empty states.
- **i18n:** `dictionaries/*.json`, merged over English so missing keys fall back (`lib/i18n.ts`).
- **SEO:** per-page metadata (`lib/seo.ts`) with canonical, hreflang alternates, Open Graph and Twitter cards; JSON-LD for the academy (DanceSchool + EducationalOrganization, both addresses), the founder (Person, verified awards only), courses and articles; `sitemap.xml` and `robots.txt` generated at build.
- **Forms:** no backend. `lib/submit.ts` composes WhatsApp and email hand-offs; if `NEXT_PUBLIC_FORM_ENDPOINT` is set at build, forms POST multipart data there instead.
- **Motion:** Framer Motion with `MotionConfig reducedMotion="user"`; CSS-only opening screen and Ken Burns hero, both disabled under reduced motion.
- **Embeds:** Instagram/Facebook videos load only on click; Google Maps iframes are lazy-loaded.

Limitations of Phase 1: no accounts, no stored submissions, no payments, uploads must be sent separately, and `robots.txt` lives under `/gouridharpana/` (a project site cannot control the domain-root robots.txt; a custom domain fixes this).

## Phase 2 and 3: recommended platform

| Layer | Recommendation |
| --- | --- |
| Web front end | Next.js (server rendering + ISR) on Vercel or a similar host; custom domain |
| API | NestJS (TypeScript) REST/GraphQL API, modular by domain |
| Database | PostgreSQL (managed: Neon, Supabase, RDS) with Prisma or TypeORM migrations |
| Auth | Email/phone OTP + password, JWT sessions; role-based access: **Super Admin, Academy Admin, Teacher, Student, Parent** |
| Payments | Razorpay (orders, subscriptions for monthly fees, webhooks, refunds); GST invoices |
| Messaging | WhatsApp Business API (via Meta Cloud API or a BSP) for admissions, reminders, receipts; transactional email (Amazon SES, Postmark or Resend) |
| Files | Cloud object storage (S3 / Cloudflare R2) with signed uploads for photos and documents |
| Video | Managed video hosting with access control (Mux, Cloudflare Stream or Vimeo) for the lesson library |
| CMS | Keep Pages CMS for marketing content, or move to a headless CMS once the admin portal exists |
| Ops | Separate staging and production; automated daily database backups with point-in-time recovery; error monitoring (Sentry); uptime checks; audit log of admin actions |

### Roles

- **Super Admin:** everything, including other admins, settings and finance.
- **Academy Admin:** admissions, students, batches, fees, events, content.
- **Teacher:** own batches, attendance, progress notes, lesson uploads.
- **Student:** own schedule, lessons, attendance, fees, certificates.
- **Parent:** linked children's schedule, attendance, fees, communication.

### Data model outline

```
User(id, name, email, phone, role, password_hash, status, created_at)
Guardian(id, user_id, relation) ── StudentGuardian(student_id, guardian_id)
Student(id, user_id?, full_name, dob, address, photo_url, joined_on, status)
Centre(id, name, address, map_url)                      -- Thrissur, Kodungallur, Online
Course(id, slug, title, dance_form, level, description, eligibility, age_group,
       duration, frequency, outcomes, fee_plan_id, status)
Batch(id, course_id, centre_id, teacher_id, schedule (RRULE), timezone, capacity, start_date, end_date)
Enrolment(id, student_id, batch_id, status, start_date, end_date)
Admission(id, applicant data…, course_id, preference, documents[], status
          [new|contacted|trial|accepted|rejected|waitlisted], notes, created_at)
Document(id, owner_type, owner_id, kind, storage_key, uploaded_at)
AttendanceSession(id, batch_id, date, teacher_id)
Attendance(id, session_id, student_id, status [present|absent|late|excused], note)
FeePlan(id, name, amount, currency, interval [one-off|monthly|term], tax)
Invoice(id, student_id, fee_plan_id, period, amount, due_date, status)
Payment(id, invoice_id, provider [razorpay|cash|bank], provider_ref, amount, paid_at, status)
Event(id, title, type, starts_at, ends_at, venue, description, capacity, registration_open)
EventRegistration(id, event_id, student_id | guest data, status)
Lesson(id, course_id, title, video_asset_id, notes, order, visibility)
Progress(id, student_id, course_id, level, assessed_by, assessed_on, remarks)
Certificate(id, student_id, course_id, level, issued_on, serial, qr_token, pdf_url, revoked)
AuditLog(id, actor_id, action, entity, entity_id, at, diff)
```

**Certificates with QR verification:** each certificate gets a random, unguessable `qr_token`; the QR code encodes `https://<domain>/verify/<qr_token>`, a public page showing the student name, course, level, issue date and status (valid or revoked), with no other personal data.

### Migration path from Phase 1

1. Keep this repository as the marketing front end; move hosting to Vercel when server features are needed.
2. Point `NEXT_PUBLIC_FORM_ENDPOINT` at the new API's admissions endpoint so the existing form works unchanged.
3. Add the student/parent portal and admin as authenticated routes or a separate app sharing the design system.
