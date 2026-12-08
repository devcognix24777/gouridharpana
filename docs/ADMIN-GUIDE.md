# Admin guide: editing the website with Pages CMS

The website's content lives in files in the GitHub repository. Pages CMS gives the academy a simple editor for those files; no coding is needed.

## One-time setup

1. The academy needs a free GitHub account with **write access** to the repository `devcognix24777/gouridharpana` (the repository owner invites it: Settings → Collaborators → Add people).
2. Go to **https://app.pagescms.org** and choose **Sign in with GitHub**.
3. Allow Pages CMS to access the repository when GitHub asks (install the Pages CMS GitHub app on the repository).
4. Open **devcognix24777 / gouridharpana**, branch **main**.

## What you can edit

| Section in Pages CMS | What it controls |
| --- | --- |
| Site settings | Academy name, tagline, phone, WhatsApp, email, centres and maps, Instagram, home page photo or video, admissions note |
| Courses | The 12 courses: summary, description, dance form, eligibility, age group, duration, frequency, outcomes, faculty, fee, availability |
| Events & workshops | Upcoming events. Past events disappear automatically (the site rebuilds weekly) |
| Testimonials | Quotes from students or parents (only with their written permission) |
| Gallery | Photographs (with description, caption, category, credit) and videos (Instagram or Facebook links) |
| Performances & productions | Productions and upcoming performances |
| Achievements | The founder's timeline and student achievements |
| Faculty | Teachers' names, roles, bios and photos |
| Press | Newspaper and media coverage with links |
| Knowledge Centre articles | Articles, by category; tick **Draft** to hide one |

Until a section has entries, the website shows a tasteful "to be announced" message there.

## Making a change

1. Open the section, edit the fields, and press **Save**.
2. Pages CMS saves the change to GitHub. The website rebuilds automatically; the change is live in about 2–4 minutes.
3. To check progress: repository → **Actions** tab → "Build and deploy".

## Tips

- **Photos:** upload JPG or WebP, ideally 2000 px on the long side and under 1 MB. Always write a short description (alt text) for people using screen readers.
- **Course slugs** form the page address (e.g. `/courses/beginner/`). Do not change a slug after the page is published.
- **"On enquiry":** leave this text in any course field whose details you would rather share personally.
- **Dates:** use the date picker; event dates are shown in India time.
- **Hero video:** upload an MP4 (short, silent, under ~8 MB) to the media library and enter its path (e.g. `/images/showreel.mp4`) in Site settings → Home page hero → Hero video file. The photograph is used when the video is blank or the visitor prefers reduced motion.
- **Mistakes:** every save is a version in GitHub history and can be restored by the developer.
- **Translations:** Malayalam and Hindi interface text lives in `dictionaries/ml.json` and `dictionaries/hi.json`; ask the developer to update those.
