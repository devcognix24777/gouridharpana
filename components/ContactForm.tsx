'use client';

import { useState } from 'react';
import type { Dictionary } from '@/lib/i18n';
import { composeText, handoffLinks, postToEndpoint, FORM_ENDPOINT } from '@/lib/submit';

export function ContactForm({ dict }: { dict: Dictionary }) {
  const f = dict.form;
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'handoff' | 'sent'>('idle');
  const [links, setLinks] = useState<{ whatsapp: string; mailto: string } | null>(null);

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const e: Record<string, string> = {};
    for (const k of ['name', 'phone', 'message']) if (!String(fd.get(k) ?? '').trim()) e[k] = f.required;
    const email = String(fd.get('email') ?? '');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Please enter a valid email address';
    setErrors(e);
    if (Object.keys(e).length) return;
    const subject = `Website enquiry: ${fd.get('name')}`;
    const text = composeText('Enquiry to Gouridharpana Dance Academy (sent from the website)', [
      [f.name, String(fd.get('name'))],
      [f.phone, String(fd.get('phone'))],
      [f.email, email],
      [f.message, String(fd.get('message'))],
    ]);
    setLinks(handoffLinks(subject, text));
    if (FORM_ENDPOINT) {
      setState('sending');
      try {
        await postToEndpoint(form, subject);
        setState('sent');
        return;
      } catch {}
    }
    setState('handoff');
  };

  if (state === 'sent') return <p role="status" className="font-display text-3xl text-maroon">{f.successBackend}</p>;
  if (state === 'handoff')
    return (
      <div role="status">
        <p className="font-display text-3xl text-maroon">{f.contactSuccess}</p>
        <p className="mt-3 text-muted">{f.successBody}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="btn btn-primary" href={links?.whatsapp} target="_blank" rel="noopener noreferrer">{f.sendWhatsapp}</a>
          <a className="btn btn-ghost" href={links?.mailto}>{f.sendEmail}</a>
        </div>
        <button type="button" onClick={() => setState('idle')} className="link-line mt-6 text-[0.85rem] text-maroon">{f.startOver}</button>
      </div>
    );

  const field = (k: string, label: string, type = 'text', req = true) => (
    <div className="field">
      <label htmlFor={`c-${k}`}>{label}{req ? ' *' : ''}</label>
      {type === 'textarea' ? (
        <textarea id={`c-${k}`} name={k} rows={5} aria-invalid={errors[k] ? true : undefined} aria-describedby={errors[k] ? `c-${k}-e` : undefined} />
      ) : (
        <input id={`c-${k}`} name={k} type={type} aria-invalid={errors[k] ? true : undefined} aria-describedby={errors[k] ? `c-${k}-e` : undefined} />
      )}
      {errors[k] && <p id={`c-${k}-e`} className="error">{errors[k]}</p>}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      {field('name', f.name)}
      <div className="grid gap-5 sm:grid-cols-2">
        {field('phone', f.phone, 'tel')}
        {field('email', f.email, 'email', false)}
      </div>
      {field('message', f.message, 'textarea')}
      <div>
        <button type="submit" className="btn btn-primary" disabled={state === 'sending'}>{state === 'sending' ? f.sending : f.send}</button>
      </div>
    </form>
  );
}
