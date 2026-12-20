const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

/**
 * Optional email notification helper via Web3Forms.
 * Requires VITE_WEB3FORMS_ACCESS_KEY in your .env file (or hosting environment variables).
 */
export async function submitToWeb3Forms({ subject, fromName = 'APEX Athletic Website', replyTo, fields, botcheck = '' }) {
  if (botcheck) {
    return { ok: true, mode: 'honeypot' };
  }

  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) {
    return { ok: true, mode: 'demo' };
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject,
      from_name: fromName,
      replyto: replyTo,
      ...fields,
    }),
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    throw new Error('Unexpected response from the email service. Please try again.');
  }

  if (!response.ok || !data?.success) {
    throw new Error(data?.message || 'Unable to send right now. Please try again shortly.');
  }

  return { ok: true, mode: 'live' };
}

