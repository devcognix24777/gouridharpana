'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Dictionary, Locale } from '@/lib/i18n';
import { composeText, handoffLinks, postToEndpoint, FORM_ENDPOINT, type Fields } from '@/lib/submit';

type Errors = Record<string, string>;

function ageFrom(dob: string) {
  if (!dob) return null;
  const d = new Date(dob);
  if (Number.isNaN(d.getTime())) return null;
  const now = new Date();
  let a = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) a--;
  return a;
}

export function AdmissionForm({ dict, locale, courses }: { dict: Dictionary; locale: Locale; courses: { slug: string; title: string }[] }) {
  const f = dict.form;
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'handoff' | 'sent'>('idle');
  const [links, setLinks] = useState<{ whatsapp: string; mailto: string } | null>(null);
  const [course, setCourse] = useState('');
  const [files, setFiles] = useState<string[]>([]);
  const [endpointError, setEndpointError] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('course');
    if (q && courses.some((c) => c.slug === q)) setCourse(q);
  }, [courses]);

  useEffect(() => {
    if (state === 'handoff' || state === 'sent') doneRef.current?.focus();
  }, [state]);

  const validate = (fd: FormData): Errors => {
    const e: Errors = {};
    const req = ['studentName', 'dob', 'phone', 'email', 'address', 'experience', 'danceForm', 'course', 'classPreference'];
    for (const k of req) if (!String(fd.get(k) ?? '').trim()) e[k] = f.required;
    const email = String(fd.get('email') ?? '');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Please enter a valid email address';
    const phone = String(fd.get('phone') ?? '').replace(/[\s()-]/g, '');
    if (phone && !/^\+?\d{8,15}$/.test(phone)) e.phone = 'Please enter a valid phone number';
    const age = ageFrom(String(fd.get('dob') ?? ''));
    if (age !== null && age < 18 && !String(fd.get('guardian') ?? '').trim()) e.guardian = f.guardianHint;
    if (!fd.get('agreeTerms')) e.agreeTerms = f.required;
    if (!fd.get('agreePrivacy')) e.agreePrivacy = f.required;
    return e;
  };

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const e = validate(fd);
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    const courseTitle = courses.find((c) => c.slug === fd.get('course'))?.title ?? String(fd.get('course'));
    const fields: Fields = [
      [f.studentName, String(fd.get('studentName'))],
      [f.dob, String(fd.get('dob'))],
      [f.guardian, String(fd.get('guardian') ?? '')],
      [f.phone, String(fd.get('phone'))],
      [f.email, String(fd.get('email'))],
      [f.address, String(fd.get('address'))],
      [f.experience, String(fd.get('experience'))],
      [f.experienceDetail, String(fd.get('experienceDetail') ?? '')],
      [f.danceForm, String(fd.get('danceForm'))],
      [f.course, courseTitle],
      [f.classPreference, String(fd.get('classPreference'))],
      [f.message, String(fd.get('message') ?? '')],
    ];
    const subject = `Admission application: ${fd.get('studentName')}`;
    const text = composeText('Admission application, Gouridharpana Dance Academy (sent from the website)', fields);
    setLinks(handoffLinks(subject, text));
    const chosen = ['photo', 'documents']
      .map((k) => fd.get(k))
      .filter((x): x is File => x instanceof File && x.size > 0)
      .map((x) => x.name);
    setFiles(chosen);

    if (FORM_ENDPOINT) {
      setState('sending');
      try {
        await postToEndpoint(form, subject);
        setState('sent');
        return;
      } catch {
        setEndpointError(true);
      }
    }
    setState('handoff');
  };

  const err = (k: string) =>
    errors[k] ? (
      <p id={`${k}-error`} className="error">{errors[k]}</p>
    ) : null;
  const aria = (k: string) => ({ 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? `${k}-error` : undefined });

  if (state === 'handoff' || state === 'sent') {
    return (
      <motion.div ref={doneRef} tabIndex={-1} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="border border-gold bg-cream/50 p-8 outline-none md:p-12" role="status">
        <p className="eyebrow">{dict.nav.admissions}</p>
        {state === 'sent' ? (
          <h2 className="mt-4 text-4xl text-maroon">{f.successBackend}</h2>
        ) : (
          <>
            <h2 className="mt-4 text-4xl text-maroon">{f.successTitle}</h2>
            <p className="mt-4 max-w-xl text-muted">{f.successBody}</p>
            {endpointError && <p className="mt-3 text-[0.9rem] text-[#a3261f]">The online form service could not be reached, so please send your details using a button below.</p>}
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn-primary" href={links?.whatsapp} target="_blank" rel="noopener noreferrer">{f.sendWhatsapp}</a>
              <a className="btn btn-ghost" href={links?.mailto}>{f.sendEmail}</a>
            </div>
          </>
        )}
        <div className="mt-8 border-t border-sand pt-6 text-[0.95rem] text-ink">
          <p className="font-medium">{f.rememberUploads}</p>
          <p className="mt-1 text-muted">{f.uploadNote}</p>
          {files.length > 0 && (
            <ul className="mt-3 list-inside list-disc text-[0.9rem] text-muted">
              {files.map((n) => <li key={n}>{n}</li>)}
            </ul>
          )}
        </div>
        <div className="mt-8 flex flex-wrap gap-6 text-[0.85rem]">
          <button type="button" className="link-line text-maroon" onClick={() => { setState('idle'); setErrors({}); setFiles([]); }}>{f.startOver}</button>
          <Link className="link-line text-maroon" href={`/${locale}/courses/`}>{dict.cta.allCourses}</Link>
        </div>
      </motion.div>
    );
  }

  const errorCount = Object.keys(errors).length;
  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate encType="multipart/form-data" className="space-y-12">
      <AnimatePresence>
        {errorCount > 0 && (
          <motion.div ref={summaryRef} tabIndex={-1} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="alert" className="border-l-2 border-[#a3261f] bg-[#fbeeea] px-5 py-4 text-[0.95rem] text-[#7d1d17] outline-none">
            {f.errorSummary}
          </motion.div>
        )}
      </AnimatePresence>

      <fieldset className="grid gap-6 md:grid-cols-2">
        <legend className="mb-6 font-display text-3xl text-maroon">01 · Student</legend>
        <div className="field md:col-span-2">
          <label htmlFor="studentName">{f.studentName} *</label>
          <input id="studentName" name="studentName" type="text" autoComplete="name" required {...aria('studentName')} />
          {err('studentName')}
        </div>
        <div className="field">
          <label htmlFor="dob">{f.dob} *</label>
          <input id="dob" name="dob" type="date" required {...aria('dob')} />
          {err('dob')}
        </div>
        <div className="field">
          <label htmlFor="guardian">{f.guardian}</label>
          <input id="guardian" name="guardian" type="text" {...aria('guardian')} aria-describedby={errors.guardian ? 'guardian-error' : 'guardian-hint'} />
          {errors.guardian ? err('guardian') : <p id="guardian-hint" className="hint">{f.guardianHint}</p>}
        </div>
        <div className="field">
          <label htmlFor="phone">{f.phone} *</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" required {...aria('phone')} />
          {err('phone')}
        </div>
        <div className="field">
          <label htmlFor="email">{f.email} *</label>
          <input id="email" name="email" type="email" autoComplete="email" required {...aria('email')} />
          {err('email')}
        </div>
        <div className="field md:col-span-2">
          <label htmlFor="address">{f.address} *</label>
          <textarea id="address" name="address" rows={3} autoComplete="street-address" required {...aria('address')} />
          {err('address')}
        </div>
      </fieldset>

      <fieldset className="grid gap-6 md:grid-cols-2">
        <legend className="mb-6 font-display text-3xl text-maroon">02 · Training</legend>
        <div className="field">
          <label htmlFor="experience">{f.experience} *</label>
          <select id="experience" name="experience" required defaultValue="" {...aria('experience')}>
            <option value="" disabled>{f.select}</option>
            <option>{f.experienceNone}</option>
            <option>{f.experienceSome}</option>
            <option>{f.experienceMore}</option>
            <option>{f.experienceAdvanced}</option>
          </select>
          {err('experience')}
        </div>
        <div className="field">
          <label htmlFor="danceForm">{f.danceForm} *</label>
          <select id="danceForm" name="danceForm" required defaultValue="" {...aria('danceForm')}>
            <option value="" disabled>{f.select}</option>
            <option>{dict.nav.mohiniyattam}</option>
            <option>{dict.nav.bharatanatyam}</option>
            <option>{f.both}</option>
            <option>{f.notSure}</option>
          </select>
          {err('danceForm')}
        </div>
        <div className="field md:col-span-2">
          <label htmlFor="experienceDetail">{f.experienceDetail}</label>
          <textarea id="experienceDetail" name="experienceDetail" rows={3} />
        </div>
        <div className="field">
          <label htmlFor="course">{f.course} *</label>
          <select id="course" name="course" required value={course} onChange={(e) => setCourse(e.target.value)} {...aria('course')}>
            <option value="" disabled>{f.select}</option>
            {courses.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
          </select>
          {err('course')}
        </div>
        <fieldset className="field">
          <legend className="mb-2 text-[0.85rem] font-medium">{f.classPreference} *</legend>
          <div className="space-y-2" {...aria('classPreference')}>
            {[f.prefThrissur, f.prefKodungallur, f.prefOnline].map((p, i) => (
              <label key={p} className="flex cursor-pointer items-center gap-3 !font-normal">
                <input type="radio" name="classPreference" value={p} id={`pref-${i}`} className="h-4 w-4 accent-[#5c1a1f]" />
                {p}
              </label>
            ))}
          </div>
          {err('classPreference')}
        </fieldset>
      </fieldset>

      <fieldset className="grid gap-6 md:grid-cols-2">
        <legend className="mb-6 font-display text-3xl text-maroon">03 · Documents</legend>
        <div className="field">
          <label htmlFor="photo">{f.photo}</label>
          <input id="photo" name="photo" type="file" accept="image/*" aria-describedby="upload-note" />
        </div>
        <div className="field">
          <label htmlFor="documents">{f.documents}</label>
          <input id="documents" name="documents" type="file" accept="image/*,.pdf" aria-describedby="upload-note" />
        </div>
        <p id="upload-note" className="md:col-span-2 border-l-2 border-gold pl-4 text-[0.9rem] text-muted">
          {FORM_ENDPOINT ? 'Files are uploaded with your application.' : f.uploadNote}
        </p>
        <div className="field md:col-span-2">
          <label htmlFor="message">{f.message}</label>
          <textarea id="message" name="message" rows={4} />
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="sr-only">Consent</legend>
        <label className="flex items-start gap-3 text-[0.95rem]">
          <input type="checkbox" name="agreeTerms" value="yes" className="mt-1 h-4 w-4 accent-[#5c1a1f]" {...aria('agreeTerms')} />
          <span>
            {f.agreeTerms} (<Link className="text-maroon underline" href={`/${locale}/terms/`}>{dict.nav.terms}</Link>) *
            {err('agreeTerms')}
          </span>
        </label>
        <label className="flex items-start gap-3 text-[0.95rem]">
          <input type="checkbox" name="agreePrivacy" value="yes" className="mt-1 h-4 w-4 accent-[#5c1a1f]" {...aria('agreePrivacy')} />
          <span>
            {f.agreePrivacy} (<Link className="text-maroon underline" href={`/${locale}/privacy/`}>{dict.nav.privacy}</Link>) *
            {err('agreePrivacy')}
          </span>
        </label>
      </fieldset>

      <button type="submit" className="btn btn-primary" disabled={state === 'sending'}>
        {state === 'sending' ? f.sending : f.submit}
      </button>
    </form>
  );
}
