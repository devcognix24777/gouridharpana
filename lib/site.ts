import site from '@/content/site.json';
import coursesData from '@/content/courses.json';
import eventsData from '@/content/events.json';
import testimonialsData from '@/content/testimonials.json';
import galleryData from '@/content/gallery.json';
import performancesData from '@/content/performances.json';
import achievementsData from '@/content/achievements.json';
import facultyData from '@/content/faculty.json';
import pressData from '@/content/press.json';

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '/gouridharpana';
export const SITE_ORIGIN = 'https://devcognix24777.github.io';
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;

/** Prefix a public file path (e.g. /images/x.jpg) with the base path. */
export function asset(path: string): string {
  if (!path) return path;
  if (/^https?:\/\//.test(path)) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${p}`;
}

export type Course = (typeof coursesData.courses)[number];

export interface AcademyEvent {
  title: string;
  date: string;
  endDate?: string;
  time?: string;
  venue?: string;
  type?: string;
  description?: string;
  image?: string;
  registrationUrl?: string;
}
export interface Testimonial {
  quote: string;
  name: string;
  role?: string;
  photo?: string;
}
export interface Faculty {
  name: string;
  role: string;
  bio?: string;
  photo?: string;
}
export interface PressItem {
  title: string;
  publication: string;
  date?: string;
  url?: string;
}
export interface StudentAchievement {
  title: string;
  student?: string;
  year?: string;
  detail?: string;
  image?: string;
}
export interface Upcoming {
  title: string;
  date: string;
  venue?: string;
  detail?: string;
}

export type Photo = (typeof galleryData.photos)[number];
export type Video = (typeof galleryData.videos)[number];

export const siteConfig = site;
export const courses: Course[] = coursesData.courses;
export const events: AcademyEvent[] = eventsData.events as AcademyEvent[];
export const testimonials: Testimonial[] = testimonialsData.testimonials as Testimonial[];
export const photos: Photo[] = galleryData.photos;
export const videos: Video[] = galleryData.videos;
export const productions = performancesData.productions;
export const upcomingPerformances: Upcoming[] = performancesData.upcoming as Upcoming[];
export const milestones = achievementsData.milestones;
export const studentAchievements: StudentAchievement[] = achievementsData.students as StudentAchievement[];
export const faculty: Faculty[] = facultyData.faculty as Faculty[];
export const press: PressItem[] = pressData.press as PressItem[];

export function photo(src: string): Photo | undefined {
  return photos.find((p) => p.src === src);
}

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const mapEmbed = (q: string) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
export const mapLink = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
