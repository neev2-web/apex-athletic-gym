import React, { useState, useEffect, useCallback } from 'react';
import {
  Lock,
  LogOut,
  RefreshCw,
  Trash2,
  Mail,
  Users,
  CheckCircle2,
  Clock,
  Database,
  AlertTriangle,
} from 'lucide-react';
import { isSupabaseConfigured } from '../lib/supabase';
import {
  getAdminSession,
  signInAdmin,
  signOutAdmin,
  fetchEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
  fetchSubscribers,
  deleteSubscriber,
} from '../lib/api';
import { DoubleChevron } from './BrandMark';

const STATUS_BADGES = {
  new: 'bg-volt text-on-volt',
  contacted: 'bg-sky-500/20 text-sky-300 border border-sky-500/40',
  joined: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40',
  archived: 'bg-neutral-700/60 text-neutral-300',
};

export default function AdminDashboard({ onNavigate }) {
  const [session, setSession] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [tab, setTab] = useState('enquiries');
  const [enquiries, setEnquiries] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState('');

  const loadData = useCallback(async () => {
    setLoadingData(true);
    setDataError('');
    try {
      const [enq, sub] = await Promise.all([fetchEnquiries(), fetchSubscribers()]);
      setEnquiries(enq);
      setSubscribers(sub);
    } catch (err) {
      setDataError(err.message || 'Failed to load data from Supabase.');
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const s = await getAdminSession();
        if (mounted) {
          setSession(s);
          if (s) loadData();
        }
      } finally {
        if (mounted) setCheckingAuth(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [loadData]);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setAuthError('');
    setSigningIn(true);
    try {
      const data = await signInAdmin(email.trim(), password);
      setSession(data.session);
      setPassword('');
      loadData();
    } catch (err) {
      setAuthError(err.message || 'Invalid credentials.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOutAdmin();
    setSession(null);
    setEnquiries([]);
    setSubscribers([]);
  };

  const handleStatusChange = async (id, nextStatus) => {
    try {
      await updateEnquiryStatus(id, nextStatus);
      setEnquiries((list) => list.map((item) => (item.id === id ? { ...item, status: nextStatus } : item)));
    } catch (err) {
      setDataError(err.message);
    }
  };

  const handleDeleteEnquiry = async (id) => {
    try {
      await deleteEnquiry(id);
      setEnquiries((list) => list.filter((item) => item.id !== id));
    } catch (err) {
      setDataError(err.message);
    }
  };

  const handleDeleteSubscriber = async (id) => {
    try {
      await deleteSubscriber(id);
      setSubscribers((list) => list.filter((item) => item.id !== id));
    } catch (err) {
      setDataError(err.message);
    }
  };

  const filteredEnquiries =
    statusFilter === 'all' ? enquiries : enquiries.filter((e) => e.status === statusFilter);

  if (checkingAuth) {
    return (
      <section className="mx-auto max-w-[1280px] px-4 pt-32 pb-20 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-volt">Checking session...</p>
      </section>
    );
  }

  // Not configured warning
  if (!isSupabaseConfigured) {
    return (
      <section className="mx-auto max-w-xl px-4 pt-28 pb-20">
        <div className="rounded-[24px] bg-dark-surface-container-low border border-dark-outline-variant p-8 space-y-5">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-volt/15 text-volt">
            <Database className="h-6 w-6" />
          </div>
          <h1 className="font-display text-3xl font-bold uppercase text-white">
            Supabase Setup Required
          </h1>
          <p className="text-sm leading-relaxed text-dark-on-surface-variant">
            To activate the live database, API, and Admin Dashboard:
          </p>
          <ol className="list-decimal list-inside space-y-2 text-sm text-dark-on-surface">
            <li>Create a free project at <strong className="text-white">supabase.com</strong>.</li>
            <li>Run <code className="text-volt">supabase/schema.sql</code> in the Supabase SQL Editor.</li>
            <li>Add <code className="text-volt">VITE_SUPABASE_URL</code> and <code className="text-volt">VITE_SUPABASE_ANON_KEY</code> to your <code className="text-volt">.env</code> file.</li>
            <li>Create an admin user under <strong className="text-white">Authentication → Users</strong>.</li>
          </ol>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="rounded-full bg-volt px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-on-volt hover:bg-volt-bright"
          >
            Back to Website
          </button>
        </div>
      </section>
    );
  }

  // Sign In View
  if (!session) {
    return (
      <section className="mx-auto max-w-md px-4 pt-28 pb-20">
        <div className="rounded-[24px] bg-dark-surface-container-low border border-dark-outline-variant p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-volt">
              <Lock className="h-4 w-4" />
              <span className="font-mono text-xs uppercase tracking-widest">Admin Access</span>
            </div>
            <h1 className="font-display text-3xl font-bold uppercase text-white">
              Club Manager Sign In
            </h1>
            <p className="text-xs text-dark-on-surface-variant">
              Protected by Supabase Auth & PostgreSQL Row Level Security.
            </p>
          </div>

          <form onSubmit={handleSignIn} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-medium text-dark-on-surface mb-1.5">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-dark-outline-variant bg-dark-surface-container-high px-4 py-3 text-sm text-white focus:border-volt focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="block text-xs font-medium text-dark-on-surface mb-1.5">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-dark-outline-variant bg-dark-surface-container-high px-4 py-3 text-sm text-white focus:border-volt focus:outline-none"
              />
            </div>

            {authError && (
              <div role="alert" className="flex items-center gap-2 rounded-xl border border-red-400/40 bg-red-500/10 p-3 text-xs text-red-300">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="w-full rounded-full bg-volt py-3 text-xs font-semibold uppercase tracking-wider text-on-volt hover:bg-volt-bright disabled:opacity-60"
            >
              {signingIn ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
        </div>
      </section>
    );
  }

  // Authenticated Dashboard
  const newCount = enquiries.filter((e) => e.status === 'new').length;
  const joinedCount = enquiries.filter((e) => e.status === 'joined').length;

  return (
    <section className="mx-auto max-w-[1280px] px-3 pt-24 pb-12 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div className="rounded-[24px] bg-dark-surface-container-low border border-dark-outline-variant p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <DoubleChevron />
          <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white">
            Admin Dashboard
          </h1>
          <p className="text-xs text-dark-on-surface-variant">
            Signed in as <span className="text-volt">{session.user?.email}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={loadData}
            disabled={loadingData}
            className="inline-flex items-center gap-1.5 rounded-full border border-dark-outline-variant bg-dark-surface-container-high px-4 py-2 text-xs font-semibold text-white hover:border-volt hover:text-volt"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loadingData ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-on-surface-white hover:bg-volt"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: 'Total Enquiries', value: enquiries.length, icon: Users },
          { label: 'New / Unread', value: newCount, icon: Clock },
          { label: 'Joined Members', value: joinedCount, icon: CheckCircle2 },
          { label: 'Newsletter Signups', value: subscribers.length, icon: Mail },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-[20px] bg-dark-surface-container-high border border-dark-outline-variant p-5">
            <kpi.icon className="h-4 w-4 text-volt mb-2" />
            <p className="font-display text-4xl font-bold text-white tabular-nums">{kpi.value}</p>
            <p className="text-xs text-dark-on-surface-variant mt-1">{kpi.label}</p>
          </div>
        ))}
      </div>

      {dataError && (
        <div role="alert" className="rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-xs text-red-300">
          {dataError}
        </div>
      )}

      {/* Tabs */}
      <div className="rounded-[24px] bg-dark-surface-container-low border border-dark-outline-variant p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTab('enquiries')}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider ${
                tab === 'enquiries' ? 'bg-volt text-on-volt' : 'bg-dark-surface-container-high text-dark-on-surface-variant hover:text-white'
              }`}
            >
              Enquiries ({enquiries.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('subscribers')}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider ${
                tab === 'subscribers' ? 'bg-volt text-on-volt' : 'bg-dark-surface-container-high text-dark-on-surface-variant hover:text-white'
              }`}
            >
              Subscribers ({subscribers.length})
            </button>
          </div>

          {tab === 'enquiries' && (
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter enquiries by status"
              className="rounded-full border border-dark-outline-variant bg-dark-surface-container-high px-4 py-2 text-xs text-white focus:border-volt focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="joined">Joined</option>
              <option value="archived">Archived</option>
            </select>
          )}
        </div>

        {tab === 'enquiries' ? (
          <div className="overflow-x-auto">
            {filteredEnquiries.length === 0 ? (
              <p className="py-10 text-center text-sm text-dark-on-surface-variant">
                No enquiries found.
              </p>
            ) : (
              <table className="w-full min-w-[780px] text-left text-xs">
                <thead>
                  <tr className="border-b border-dark-outline-variant font-mono uppercase tracking-wider text-dark-on-surface-variant">
                    <th className="py-3 pr-3">Ref</th>
                    <th className="py-3 pr-3">Member</th>
                    <th className="py-3 pr-3">Contact</th>
                    <th className="py-3 pr-3">Plan</th>
                    <th className="py-3 pr-3">Join Date</th>
                    <th className="py-3 pr-3">Status</th>
                    <th className="py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-outline-variant/60">
                  {filteredEnquiries.map((item) => (
                    <tr key={item.id} className="hover:bg-dark-surface-container-high/40">
                      <td className="py-3.5 pr-3 font-mono text-volt">{item.reference_id}</td>
                      <td className="py-3.5 pr-3">
                        <p className="font-semibold text-white">{item.full_name}</p>
                        <p className="text-[11px] text-dark-on-surface-variant">{item.primary_goal}</p>
                      </td>
                      <td className="py-3.5 pr-3">
                        <p className="text-white">{item.email}</p>
                        <p className="text-[11px] text-dark-on-surface-variant tabular-nums">{item.phone}</p>
                      </td>
                      <td className="py-3.5 pr-3">
                        <p className="font-medium text-white">{item.plan}</p>
                        {item.preferred_trainer !== 'No preference' && (
                          <p className="text-[11px] text-dark-on-surface-variant">Coach: {item.preferred_trainer}</p>
                        )}
                      </td>
                      <td className="py-3.5 pr-3 font-mono tabular-nums text-dark-on-surface-variant">
                        {item.preferred_join_date}
                      </td>
                      <td className="py-3.5 pr-3">
                        <select
                          value={item.status}
                          onChange={(e) => handleStatusChange(item.id, e.target.value)}
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase ${STATUS_BADGES[item.status] || ''}`}
                        >
                          <option value="new" className="bg-dark-surface-container-low text-white">new</option>
                          <option value="contacted" className="bg-dark-surface-container-low text-white">contacted</option>
                          <option value="joined" className="bg-dark-surface-container-low text-white">joined</option>
                          <option value="archived" className="bg-dark-surface-container-low text-white">archived</option>
                        </select>
                      </td>
                      <td className="py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteEnquiry(item.id)}
                          aria-label={`Delete enquiry ${item.reference_id}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-dark-on-surface-variant hover:bg-red-500/20 hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            {subscribers.length === 0 ? (
              <p className="py-10 text-center text-sm text-dark-on-surface-variant">
                No newsletter subscribers yet.
              </p>
            ) : (
              <table className="w-full min-w-[480px] text-left text-xs">
                <thead>
                  <tr className="border-b border-dark-outline-variant font-mono uppercase tracking-wider text-dark-on-surface-variant">
                    <th className="py-3 pr-3">Email</th>
                    <th className="py-3 pr-3">Source</th>
                    <th className="py-3 pr-3">Subscribed</th>
                    <th className="py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-outline-variant/60">
                  {subscribers.map((sub) => (
                    <tr key={sub.id} className="hover:bg-dark-surface-container-high/40">
                      <td className="py-3.5 pr-3 font-medium text-white">{sub.email}</td>
                      <td className="py-3.5 pr-3 text-dark-on-surface-variant">{sub.source}</td>
                      <td className="py-3.5 pr-3 font-mono tabular-nums text-dark-on-surface-variant">
                        {new Date(sub.created_at).toLocaleDateString()}
                      </td>
                      <td className="py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteSubscriber(sub.id)}
                          aria-label={`Delete subscriber ${sub.email}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-dark-on-surface-variant hover:bg-red-500/20 hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
