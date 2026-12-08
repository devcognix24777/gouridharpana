# Site map

Every page exists in three languages: `/en/…`, `/ml/…`, `/hi/…`. The root `/gouridharpana/` redirects to `/gouridharpana/en/`.

| Route | Page | Content source |
| --- | --- | --- |
| `/` | Home: hero (tagline), intro, founder teaser, Mohiniyattam, Bharatanatyam, why choose, milestones (4,210 record), featured performances and films, student achievements, gallery teaser, events, testimonials, Instagram, admission call to action, newsletter (footer) | dictionaries, `content/*` |
| `/about/` | About the academy: approach, method, centres, faculty, press | page + `faculty.json`, `press.json` |
| `/guru/` | Founder & Guru: training, honours, choreography | page + `achievements.json` |
| `/mohiniyattam/` | Educational guide to Mohiniyattam | page |
| `/bharatanatyam/` | Educational guide to Bharatanatyam | page |
| `/courses/` | 12 courses grouped by type | `courses.json` |
| `/courses/[slug]/` | Course detail (12 pages) | `courses.json` |
| `/admissions/` | Admission form with confirmation screen | `courses.json` |
| `/gallery/` | Masonry gallery, category filters, lightbox, video tab | `gallery.json` |
| `/performances/` | Productions, films, upcoming performances | `performances.json`, `gallery.json` (videos) |
| `/events/` | Upcoming events and workshops | `events.json` |
| `/achievements/` | Record feature, interactive timeline, student achievements | `achievements.json` |
| `/testimonials/` | Testimonials | `testimonials.json` |
| `/blog/` | Knowledge Centre index | `content/blog/*.md` |
| `/blog/category/[category]/` | Category listing (Mohiniyattam, Bharatanatyam, Technique, Music, Academy news) | `content/blog/*.md` |
| `/blog/[slug]/` | Article | `content/blog/*.md` |
| `/contact/` | Phone, WhatsApp, landline, email, timings, contact form, both centres with maps | `site.json` |
| `/privacy/` | Privacy policy (draft) | page |
| `/terms/` | Terms of use (draft) | page |

Generated files: `/sitemap.xml`, `/robots.txt`, `/404.html`.
