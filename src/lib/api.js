import { supabase, isSupabaseConfigured } from './supabase';
import { submitToWeb3Forms } from '../utils/formSubmit';

// ---------------- Public Form APIs ----------------

export async function submitEnquiry(payload) {
  // Honeypot spam trap
  if (payload.botcheck) {
    return { ok: true, mode: 'honeypot' };
  }

  let savedToSupabase = false;

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('enquiries').insert([
      {
        reference_id: payload.reference_id,
        plan: payload.plan,
        full_name: payload.full_name,
        email: payload.email,
        phone: payload.phone,
        preferred_join_date: payload.preferred_join_date,
        family_members: payload.family_members,
        primary_goal: payload.primary_goal,
        preferred_trainer: payload.preferred_trainer,
        notes: payload.notes || '',
        status: 'new',
      },
    ]);

    if (error) {
      throw new Error(error.message || 'Could not save your enquiry to the database.');
    }
    savedToSupabase = true;
  }

  // Optional: also trigger Web3Forms email notification if key is set
  const hasWeb3Forms = Boolean(import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim());
  if (hasWeb3Forms) {
    await submitToWeb3Forms({
      subject: `New ${payload.plan} Enquiry (${payload.reference_id}) — ${payload.full_name}`,
      replyTo: payload.email,
      fields: payload,
    });
  }

  if (savedToSupabase) return { ok: true, mode: 'supabase' };
  if (hasWeb3Forms) return { ok: true, mode: 'live' };
  return { ok: true, mode: 'demo' };
}

export async function subscribeNewsletter(email) {
  let savedToSupabase = false;

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert([{ email, source: 'Website Footer Newsletter' }]);

    // 23505 = unique violation (already subscribed) — treat as friendly success
    if (error && error.code !== '23505') {
      throw new Error(error.message || 'Could not subscribe right now.');
    }
    savedToSupabase = true;
  }

  const hasWeb3Forms = Boolean(import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim());
  if (hasWeb3Forms && !savedToSupabase) {
    await submitToWeb3Forms({
      subject: `New Newsletter Signup — ${email}`,
      replyTo: email,
      fields: { subscriber_email: email, source: 'Website Footer Newsletter' },
    });
  }

  if (savedToSupabase) return { ok: true, mode: 'supabase' };
  if (hasWeb3Forms) return { ok: true, mode: 'live' };
  return { ok: true, mode: 'demo' };
}

// ---------------- Class Reservations APIs ----------------

export async function fetchTodayClassCounts() {
  if (!isSupabaseConfigured || !supabase) return {};
  const { data, error } = await supabase.rpc('get_today_class_counts');

  if (error || !data) return {};
  const map = {};
  for (const row of data) {
    map[`${row.class_time}-${row.class_name}`] = row.reserved_count;
  }
  return map;
}

export async function reserveClassSpot({ classTime, className }) {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: true, mode: 'demo' };
  }
  const { error } = await supabase.from('class_reservations').insert([
    {
      class_time: classTime,
      class_name: className,
    },
  ]);
  if (error) {
    throw new Error(error.message || 'Unable to reserve your spot.');
  }
  return { ok: true, mode: 'supabase' };
}

// ---------------- Admin Auth & Management APIs ----------------

export async function signInAdmin(email, password) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.');
  }
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw new Error(error.message);
  return data;
}

export async function signOutAdmin() {
  if (!supabase) return;
  await supabase.auth.signOut();
}

export async function getAdminSession() {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data?.session || null;
}

export async function fetchEnquiries() {
  const { data, error } = await supabase
    .from('enquiries')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data || [];
}

export async function updateEnquiryStatus(id, status) {
  const { error } = await supabase.from('enquiries').update({ status }).eq('id', id);
  if (error) throw new Error(error.message);
}

export async function deleteEnquiry(id) {
  const { error } = await supabase.from('enquiries').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function fetchSubscribers() {
  const { data, error } = await supabase
    .from('newsletter_subscribers')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data || [];
}

export async function deleteSubscriber(id) {
  const { error } = await supabase.from('newsletter_subscribers').delete().eq('id', id);
  if (error) throw new Error(error.message);
}
