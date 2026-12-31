// Receives both site forms and saves them in Wix Forms, which emails the owner.
// Messages appear in the Wix dashboard under Forms & Submissions.
import type { APIRoute } from 'astro';
import { fetchWithAuth } from '@wix/sdk/context';

export const prerender = false;

// Wix form ids, and which site input fills which Wix field.
const FORMS: Record<string, { id: string; honeypot: string; page: string; fields: Record<string, string>; required: string[] }> = {
  contact: {
    id: 'd2fa2257-52ef-412f-bc34-42c069caa4cc',
    honeypot: 'company',
    page: 'contact',
    fields: { 'first-name': 'first_name', 'last-name': 'last_name', email: 'email', subject: 'subject', message: 'message' },
    required: ['first-name', 'email', 'message'],
  },
  'work-with-me': {
    id: '58b051dc-699a-46e4-9a61-08f05acca3ee',
    honeypot: 'company-url',
    page: 'work-with-me',
    fields: { name: 'name', brand: 'brand', email: 'email', type: 'type', budget: 'budget', message: 'message' },
    required: ['name', 'brand', 'email', 'message'],
  },
};

const go = (path: string) => new Response(null, { status: 303, headers: { Location: path } });

export const POST: APIRoute = async ({ request }) => {
  const data = await request.formData().catch(() => null);
  const text = (key: string) => String(data?.get(key) ?? '').trim();
  const base = text('lang') === 'en' ? '/en' : '';
  const form = FORMS[text('form-name')];
  if (!data || !form) return go(`${base}/contact/?error=1#send-error`);

  const thanks = `${base}/contact/thanks/`;
  const failed = `${base}/${form.page}/?error=1#send-error`;
  if (text(form.honeypot)) return go(thanks); // a bot filled the hidden field
  if (form.required.some((key) => !text(key))) return go(failed);

  const submissions: Record<string, string> = {};
  for (const [input, target] of Object.entries(form.fields)) {
    const value = text(input);
    if (value) submissions[target] = value;
  }

  try {
    const res = await fetchWithAuth('https://www.wixapis.com/form-submission-service/v4/submissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ submission: { formId: form.id, submissions } }),
    });
    if (res.ok) return go(thanks);
    console.error('Wix Forms refused the message', res.status, await res.text());
  } catch (error) {
    console.error('Could not reach Wix Forms', error);
  }
  return go(failed);
};
