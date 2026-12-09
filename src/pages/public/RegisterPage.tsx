import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { z } from 'zod';
import {
  Check,
  AlertCircle,
  Users,
  User,
  Plus,
  Trash2,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  CreditCard,
  Upload,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { avianService } from '@/services/avianService';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import type { CompetitionEvent, TeamSubmission } from '@/types/avian';

const personalSchema = z.object({
  full_name: z.string().trim().min(2, 'Enter your full name (at least 2 characters).'),
  email: z.string().trim().email('Enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number.'),
});

const institutionSchema = z.object({
  college_name: z.string().trim().min(3, 'Enter your full college / institution name.'),
  department: z.string().trim().min(2, 'Enter your department.'),
  degree: z.string().trim().min(2, 'Select or enter your degree.'),
  year_of_study: z.string().trim().min(1, 'Select your year of study.'),
});

const DEGREE_OPTIONS = ['BBA', 'MBA', 'B.Com', 'M.Com', 'B.Sc', 'M.Sc', 'BA', 'MA', 'B.E / B.Tech', 'Other'];
const YEAR_OPTIONS = ['1st Year', '2nd Year', '3rd Year', 'Final Year'];

export function RegisterPage() {
  const { config, events, refresh } = useSite();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useDocumentMeta({
    title: 'Register for AVIAN 2027',
    description: 'Complete your official AVIAN 2027 management meet registration and receive your QR-verified Digital Event Pass.',
  });

  // Form state (clean operational Inter UI, no heavy cinematic lag)
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [collegeName, setCollegeName] = useState('');
  const [department, setDepartment] = useState('');
  const [degree, setDegree] = useState('BBA');
  const [yearOfStudy, setYearOfStudy] = useState('2nd Year');

  const [selectedEventIds, setSelectedEventIds] = useState<string[]>([]);
  const [teamsMap, setTeamsMap] = useState<Record<string, TeamSubmission>>({});

  const [transactionRef, setTransactionRef] = useState('');
  const [proofFileName, setProofFileName] = useState<string>('');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [step, setStep] = useState<number>(1);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);

  // Pre-select event if navigated from /events/:slug
  useEffect(() => {
    const slug = searchParams.get('event');
    if (!slug || events.length === 0) return;
    const match = events.find((e) => e.slug === slug && e.registration_open && e.registered_count < e.max_capacity);
    if (match && !selectedEventIds.includes(match.id)) {
      setSelectedEventIds([match.id]);
    }
  }, [searchParams, events]);

  const selectedEvents = useMemo(
    () => events.filter((e) => selectedEventIds.includes(e.id)),
    [events, selectedEventIds]
  );

  const teamEvents = useMemo(
    () => selectedEvents.filter((e) => e.participation_type === 'team'),
    [selectedEvents]
  );

  const hasTeamEvents = teamEvents.length > 0;
  const totalFee = useMemo(
    () => selectedEvents.reduce((sum, e) => sum + e.fee_inr, 0),
    [selectedEvents]
  );

  // Dynamic step list (Step 4 Team Registration hidden for individual-only selections)
  const visibleSteps = useMemo(() => {
    const list = [
      { id: 1, label: 'Personal' },
      { id: 2, label: 'Institution' },
      { id: 3, label: 'Events' },
    ];
    if (hasTeamEvents) list.push({ id: 4, label: 'Team' });
    list.push({ id: 5, label: 'Payment' });
    list.push({ id: 6, label: 'Review' });
    return list;
  }, [hasTeamEvents]);

  // Ensure teamsMap stays initialized for every selected team event
  useEffect(() => {
    setTeamsMap((prev) => {
      const next = { ...prev };
      for (const evt of teamEvents) {
        if (!next[evt.id]) {
          const initialMembers = Array.from({ length: Math.max(1, evt.min_team_size) }, (_, i) => ({
            member_name: i === 0 ? fullName : '',
            member_phone: i === 0 ? phone : '',
            member_email: i === 0 ? email : '',
            college_name: collegeName,
            department,
            is_leader: i === 0,
          }));
          next[evt.id] = {
            event_id: evt.id,
            event_title: `${evt.title} — ${evt.subtitle}`,
            team_name: '',
            leader_name: fullName,
            leader_email: email,
            leader_phone: phone,
            college_name: collegeName,
            members: initialMembers,
          };
        }
      }
      return next;
    });
  }, [teamEvents, fullName, email, phone, collegeName, department]);

  const toggleEvent = (evt: CompetitionEvent) => {
    setGlobalError('');
    if (selectedEventIds.includes(evt.id)) {
      setSelectedEventIds((prev) => prev.filter((id) => id !== evt.id));
      return;
    }

    if (!evt.registration_open || evt.registered_count >= evt.max_capacity) {
      setGlobalError(`${evt.title} is currently closed or at full capacity.`);
      return;
    }
    if (selectedEventIds.length >= config.max_events_per_participant) {
      setGlobalError(`You may select at most ${config.max_events_per_participant} competitions per participant.`);
      return;
    }
    const conflicting = selectedEvents.find(
      (s) => s.schedule_slot && evt.schedule_slot && s.schedule_slot === evt.schedule_slot
    );
    if (conflicting) {
      setGlobalError(
        `Schedule conflict: ${evt.title} (${evt.schedule_slot}) overlaps with ${conflicting.title}. Deselect one to continue.`
      );
      return;
    }
    setSelectedEventIds((prev) => [...prev, evt.id]);
  };

  const validateCurrentStep = (): boolean => {
    setFieldErrors({});
    setGlobalError('');

    if (step === 1) {
      const parsed = personalSchema.safeParse({ full_name: fullName, email, phone });
      if (!parsed.success) {
        const errs: Record<string, string> = {};
        for (const issue of parsed.error.issues) {
          errs[String(issue.path[0])] = issue.message;
        }
        setFieldErrors(errs);
        return false;
      }
      return true;
    }

    if (step === 2) {
      const parsed = institutionSchema.safeParse({
        college_name: collegeName,
        department,
        degree,
        year_of_study: yearOfStudy,
      });
      if (!parsed.success) {
        const errs: Record<string, string> = {};
        for (const issue of parsed.error.issues) {
          errs[String(issue.path[0])] = issue.message;
        }
        setFieldErrors(errs);
        return false;
      }
      return true;
    }

    if (step === 3) {
      if (selectedEventIds.length === 0) {
        setGlobalError('Select at least one competition to proceed.');
        return false;
      }
      return true;
    }

    if (step === 4 && hasTeamEvents) {
      for (const evt of teamEvents) {
        const team = teamsMap[evt.id];
        if (!team || team.team_name.trim().length < 2) {
          setGlobalError(`Enter a valid Team Name for ${evt.title}.`);
          return false;
        }
        if (team.members.length < evt.min_team_size || team.members.length > evt.max_team_size) {
          setGlobalError(`${evt.title} requires ${evt.min_team_size}–${evt.max_team_size} members.`);
          return false;
        }
        for (let i = 0; i < team.members.length; i++) {
          const m = team.members[i];
          if (m.member_name.trim().length < 2 || !/^[6-9]\d{9}$/.test(m.member_phone.trim())) {
            setGlobalError(`Enter valid name and 10-digit mobile for Member ${i + 1} in ${evt.title}.`);
            return false;
          }
        }
      }
      return true;
    }

    if (step === 5) {
      if (totalFee > 0 && config.payment_mode === 'manual_verification' && transactionRef.trim().length < 4) {
        setGlobalError('Enter your UPI / Bank Transaction Reference (UTR) to submit for verification.');
        return false;
      }
      return true;
    }

    return true;
  };

  const goNext = () => {
    if (!validateCurrentStep()) return;
    const idx = visibleSteps.findIndex((s) => s.id === step);
    if (idx < visibleSteps.length - 1) {
      setStep(visibleSteps[idx + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goBack = () => {
    setGlobalError('');
    const idx = visibleSteps.findIndex((s) => s.id === step);
    if (idx > 0) {
      setStep(visibleSteps[idx - 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = async () => {
    if (submitting) return;
    setGlobalError('');
    if (!consentAccepted) {
      setGlobalError('You must accept the AVIAN 2027 Royal Code and Privacy Policy to register.');
      return;
    }

    setSubmitting(true);
    try {
      const teamPayload = teamEvents.map((evt) => ({
        ...teamsMap[evt.id],
        leader_name: fullName.trim(),
        leader_email: email.trim(),
        leader_phone: phone.trim(),
        college_name: collegeName.trim(),
      }));

      const record = await avianService.registerParticipant({
        full_name: fullName,
        email,
        phone,
        college_name: collegeName,
        department,
        degree,
        year_of_study: yearOfStudy,
        event_ids: selectedEventIds,
        teams: teamPayload,
        payment_mode: totalFee === 0 ? 'free' : config.payment_mode,
        transaction_reference: transactionRef.trim() || undefined,
        proof_file_name: proofFileName || undefined,
        consent_accepted: consentAccepted,
        website: honeypot,
      });

      await refresh();
      try {
        window.sessionStorage.setItem('avian27_last_registration', JSON.stringify(record));
      } catch {
        // Safe fallback for private/in-app browsers
      }
      navigate(`/registration/success?code=${encodeURIComponent(record.registration_code)}`, {
        state: { registration: record },
      });
    } catch (err) {
      setGlobalError(err instanceof Error ? err.message : 'Registration could not be completed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!config.registration_open) {
    return (
      <div className="bg-obsidian py-24 px-4">
        <div className="mx-auto max-w-lg bg-surface border-engraved p-10 text-center space-y-4">
          <h1 className="font-heading text-2xl text-champagne uppercase">Registration Closed</h1>
          <p className="text-sm text-ivory-muted">
            Online registration for AVIAN 2027 is currently paused by the organizing committee.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-obsidian py-6 sm:py-14 px-3 sm:px-6 lg:px-8 font-ui">
      <div className="mx-auto max-w-4xl">
        {/* Clean Operational Header */}
        <div className="mb-5 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 border-b border-antique-gold/30 pb-4 sm:pb-6">
          <div>
            <h1 className="font-heading text-xl sm:text-3xl font-bold text-champagne tracking-[0.06em]">
              AVIAN 2027 Registration
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-ivory-muted">
              Fast mobile-first onboarding. Receive your Registration ID &amp; QR Digital Pass instantly.
            </p>
          </div>
          <span className="text-xs text-gold font-semibold shrink-0">
            Step {visibleSteps.findIndex((s) => s.id === step) + 1} of {visibleSteps.length} ·{' '}
            {visibleSteps.find((s) => s.id === step)?.label}
          </span>
        </div>

        {/* Mobile App Progress Bar (< sm) */}
        <div className="sm:hidden mb-5">
          <div className="h-1.5 w-full rounded-full bg-surface-elevated overflow-hidden">
            <div
              className="h-full bg-linear-to-r from-crimson via-gold to-champagne transition-all duration-300"
              style={{
                width: `${((visibleSteps.findIndex((s) => s.id === step) + 1) / visibleSteps.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Desktop Stepper Indicator (sm+) */}
        <ol className="hidden sm:grid mb-8 grid-cols-6 gap-2" aria-label="Registration Progress">
          {visibleSteps.map((s, idx) => {
            const currentIdx = visibleSteps.findIndex((x) => x.id === step);
            const done = idx < currentIdx;
            const active = s.id === step;
            return (
              <li
                key={s.id}
                className={`flex items-center gap-2 border px-3 py-2 text-xs rounded-md transition-colors ${
                  active
                    ? 'border-gold bg-surface-elevated text-champagne font-semibold'
                    : done
                    ? 'border-antique-gold/50 bg-surface text-gold'
                    : 'border-antique-gold/20 bg-[#0E0808] text-ivory-muted/70'
                }`}
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-[10px]">
                  {done ? <Check className="h-3 w-3" /> : idx + 1}
                </span>
                <span className="truncate">{s.label}</span>
              </li>
            );
          })}
        </ol>

        {/* Global Error Alert */}
        {globalError && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 border border-ruby bg-burgundy/70 px-4 py-3.5 text-sm text-ivory rounded-md"
          >
            <AlertCircle className="h-5 w-5 text-[#F06560] shrink-0 mt-0.5" />
            <span>{globalError}</span>
          </div>
        )}

        {/* Hidden Spam Honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* Main Card */}
        <div className="bg-surface border border-antique-gold/35 rounded-md p-4 sm:p-8 space-y-6">
          {/* STEP 1 — PERSONAL INFORMATION */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-champagne">Personal Information</h2>
                <p className="text-xs text-ivory-muted mt-1">
                  Enter details exactly as they should appear on your Digital Event Pass and Official Certificate.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2 flex flex-col gap-2">
                  <label htmlFor="full_name" className="text-xs font-medium text-ivory">
                    Full Name *
                  </label>
                  <input
                    id="full_name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Karthik Subramanian"
                    className="w-full rounded-md border border-antique-gold/40 bg-obsidian px-3.5 py-3 sm:py-2.5 text-base sm:text-sm text-ivory placeholder:text-ivory-muted/55 focus:border-gold focus:outline-none"
                  />
                  {fieldErrors.full_name && <p className="text-xs text-[#F06560]">{fieldErrors.full_name}</p>}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-medium text-ivory">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@college.edu.in"
                    className="w-full rounded-md border border-antique-gold/40 bg-obsidian px-3.5 py-3 sm:py-2.5 text-base sm:text-sm text-ivory placeholder:text-ivory-muted/55 focus:border-gold focus:outline-none"
                  />
                  {fieldErrors.email && <p className="text-xs text-[#F06560]">{fieldErrors.email}</p>}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-xs font-medium text-ivory">
                    Mobile Number (10 digits) *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="9876543210"
                    className="w-full rounded-md border border-antique-gold/40 bg-obsidian px-3.5 py-3 sm:py-2.5 text-base sm:text-sm text-ivory placeholder:text-ivory-muted/55 focus:border-gold focus:outline-none"
                  />
                  {fieldErrors.phone && <p className="text-xs text-[#F06560]">{fieldErrors.phone}</p>}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 — INSTITUTION INFORMATION */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-champagne">Institution Information</h2>
                <p className="text-xs text-ivory-muted mt-1">
                  College ID verification will be matched against this academic record at check-in.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2 flex flex-col gap-2">
                  <label htmlFor="college_name" className="text-xs font-medium text-ivory">
                    College / University Name *
                  </label>
                  <input
                    id="college_name"
                    type="text"
                    value={collegeName}
                    onChange={(e) => setCollegeName(e.target.value)}
                    placeholder="Full official name of your institution"
                    className="w-full rounded-md border border-antique-gold/40 bg-obsidian px-3.5 py-3 sm:py-2.5 text-base sm:text-sm text-ivory placeholder:text-ivory-muted/55 focus:border-gold focus:outline-none"
                  />
                  {fieldErrors.college_name && <p className="text-xs text-[#F06560]">{fieldErrors.college_name}</p>}
                </div>

                <div className="sm:col-span-2 flex flex-col gap-2">
                  <label htmlFor="department" className="text-xs font-medium text-ivory">
                    Department *
                  </label>
                  <input
                    id="department"
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="e.g., Department of Management Studies / Commerce"
                    className="w-full rounded-md border border-antique-gold/40 bg-obsidian px-3.5 py-3 sm:py-2.5 text-base sm:text-sm text-ivory placeholder:text-ivory-muted/55 focus:border-gold focus:outline-none"
                  />
                  {fieldErrors.department && <p className="text-xs text-[#F06560]">{fieldErrors.department}</p>}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="degree" className="text-xs font-medium text-ivory">
                    Degree *
                  </label>
                  <select
                    id="degree"
                    value={degree}
                    onChange={(e) => setDegree(e.target.value)}
                    className="w-full rounded-md border border-antique-gold/40 bg-obsidian px-3.5 py-3 sm:py-2.5 text-base sm:text-sm text-ivory focus:border-gold focus:outline-none"
                  >
                    {DEGREE_OPTIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="year_of_study" className="text-xs font-medium text-ivory">
                    Year of Study *
                  </label>
                  <select
                    id="year_of_study"
                    value={yearOfStudy}
                    onChange={(e) => setYearOfStudy(e.target.value)}
                    className="w-full rounded-md border border-antique-gold/40 bg-obsidian px-3.5 py-3 sm:py-2.5 text-base sm:text-sm text-ivory focus:border-gold focus:outline-none"
                  >
                    {YEAR_OPTIONS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3 — EVENT SELECTION */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-semibold text-champagne">Select Competitions</h2>
                  <p className="text-xs text-ivory-muted mt-1">
                    Select up to {config.max_events_per_participant} non-conflicting competitions. Schedule slots and capacity are validated automatically.
                  </p>
                </div>
                <span className="border border-gold/45 bg-obsidian px-3 py-1 text-xs text-gold rounded-md">
                  Selected: {selectedEventIds.length} / {config.max_events_per_participant}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {events.map((evt) => {
                  const selected = selectedEventIds.includes(evt.id);
                  const spotsLeft = Math.max(0, evt.max_capacity - evt.registered_count);
                  const disabled = !evt.registration_open || spotsLeft === 0;
                  return (
                    <button
                      key={evt.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => toggleEvent(evt)}
                      className={`text-left rounded-md border p-4 transition-all cursor-pointer ${
                        selected
                          ? 'border-gold bg-surface-elevated ring-1 ring-gold/40'
                          : disabled
                          ? 'border-antique-gold/15 bg-[#0A0606] opacity-50 cursor-not-allowed'
                          : 'border-antique-gold/30 bg-obsidian hover:border-gold/60'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] uppercase tracking-wider text-gold">
                            {evt.category} · {evt.schedule_slot || 'Flexible'}
                          </p>
                          <h3 className="mt-1 font-semibold text-champagne">
                            {evt.title} — <span className="font-normal text-ivory">{evt.subtitle}</span>
                          </h3>
                        </div>
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border ${
                            selected
                              ? 'border-gold bg-gold text-obsidian'
                              : 'border-antique-gold/50'
                          }`}
                        >
                          {selected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ivory-muted">
                        <span className="inline-flex items-center gap-1">
                          {evt.participation_type === 'individual' ? (
                            <User className="h-3.5 w-3.5 text-gold" />
                          ) : (
                            <Users className="h-3.5 w-3.5 text-gold" />
                          )}
                          {evt.participation_type === 'individual'
                            ? 'Individual'
                            : `Team (${evt.min_team_size}–${evt.max_team_size})`}
                        </span>
                        <span>{evt.fee_inr > 0 ? `₹${evt.fee_inr}` : 'Free'}</span>
                        <span>{spotsLeft} seats left</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4 — TEAM REGISTRATION (DYNAMIC) */}
          {step === 4 && hasTeamEvents && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-champagne">Team Details</h2>
                <p className="text-xs text-ivory-muted mt-1">
                  Provide team names and member contacts for each team-based competition selected.
                </p>
              </div>

              {teamEvents.map((evt) => {
                const team = teamsMap[evt.id];
                if (!team) return null;
                return (
                  <div key={evt.id} className="border border-antique-gold/35 bg-obsidian rounded-md p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-semibold text-champagne">
                        {evt.title} — {evt.subtitle}
                      </h3>
                      <span className="text-xs text-gold">
                        Required: {evt.min_team_size}–{evt.max_team_size} members
                      </span>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-medium text-ivory">Team Name *</label>
                      <input
                        type="text"
                        value={team.team_name}
                        onChange={(e) =>
                          setTeamsMap((prev) => ({
                            ...prev,
                            [evt.id]: { ...team, team_name: e.target.value },
                          }))
                        }
                        placeholder="e.g., Sovereign Strategists"
                        className="w-full rounded-md border border-antique-gold/40 bg-surface px-3.5 py-2 text-sm text-ivory focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div className="space-y-3">
                      {team.members.map((member, mIdx) => (
                        <div
                          key={mIdx}
                          className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end border border-antique-gold/20 bg-surface p-3 rounded-md"
                        >
                          <div className="sm:col-span-5 flex flex-col gap-1.5">
                            <label className="text-[11px] text-ivory-muted">
                              Member {mIdx + 1} {mIdx === 0 ? '(Team Leader)' : ''} Name *
                            </label>
                            <input
                              type="text"
                              value={member.member_name}
                              onChange={(e) => {
                                const updated = [...team.members];
                                updated[mIdx] = { ...member, member_name: e.target.value };
                                setTeamsMap((prev) => ({ ...prev, [evt.id]: { ...team, members: updated } }));
                              }}
                              className="w-full rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-5 flex flex-col gap-1.5">
                            <label className="text-[11px] text-ivory-muted">Mobile (10 digits) *</label>
                            <input
                              type="tel"
                              maxLength={10}
                              value={member.member_phone}
                              onChange={(e) => {
                                const updated = [...team.members];
                                updated[mIdx] = {
                                  ...member,
                                  member_phone: e.target.value.replace(/\D/g, ''),
                                };
                                setTeamsMap((prev) => ({ ...prev, [evt.id]: { ...team, members: updated } }));
                              }}
                              className="w-full rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-2 flex justify-end">
                            {team.members.length > evt.min_team_size && mIdx > 0 && (
                              <button
                                type="button"
                                onClick={() => {
                                  const updated = team.members.filter((_, idx) => idx !== mIdx);
                                  setTeamsMap((prev) => ({ ...prev, [evt.id]: { ...team, members: updated } }));
                                }}
                                className="inline-flex items-center gap-1 border border-crimson/60 px-2.5 py-2 text-xs text-champagne hover:bg-crimson/40 rounded-md cursor-pointer"
                                aria-label={`Remove member ${mIdx + 1}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}

                      {team.members.length < evt.max_team_size && (
                        <button
                          type="button"
                          onClick={() =>
                            setTeamsMap((prev) => ({
                              ...prev,
                              [evt.id]: {
                                ...team,
                                members: [
                                  ...team.members,
                                  {
                                    member_name: '',
                                    member_phone: '',
                                    college_name: collegeName,
                                    department,
                                    is_leader: false,
                                  },
                                ],
                              },
                            }))
                          }
                          className="inline-flex items-center gap-1.5 border border-antique-gold/50 px-3 py-1.5 text-xs text-gold hover:border-gold rounded-md cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" /> Add Team Member
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* STEP 5 — PAYMENT */}
          {step === 5 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-champagne">Registration Fee & Payment</h2>
                <p className="text-xs text-ivory-muted mt-1">
                  Payment mode is controlled centrally by the AVIAN 2027 organizing committee.
                </p>
              </div>

              <div className="border border-antique-gold/35 bg-obsidian rounded-md p-5 flex items-center justify-between">
                <span className="text-sm text-ivory-muted">Total Payable Amount</span>
                <span className="font-heading text-2xl font-bold text-gold">
                  {totalFee > 0 ? `₹${totalFee}` : '₹0 (Free Entry)'}
                </span>
              </div>

              {totalFee === 0 || config.payment_mode === 'free' ? (
                <div className="flex items-start gap-3 border border-gold/40 bg-surface-elevated p-4 rounded-md text-sm text-ivory">
                  <ShieldCheck className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-champagne">No Payment Required</p>
                    <p className="text-xs text-ivory-muted mt-1">
                      Your selected competitions currently have Free Registration enabled. Continue to Review & Confirm.
                    </p>
                  </div>
                </div>
              ) : config.payment_mode === 'manual_verification' ? (
                <div className="space-y-4 border border-antique-gold/40 bg-obsidian p-5 rounded-md">
                  <div className="flex items-start gap-2.5 text-xs text-champagne">
                    <CreditCard className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                    <p>
                      Transfer <strong>₹{totalFee}</strong> using the official institutional payment instructions below, then enter your Transaction Reference / UTR. Your pass will remain in <strong>Pending Verification</strong> until confirmed by a faculty coordinator.
                    </p>
                  </div>
                  {config.upi_id && (
                    <p className="text-xs text-ivory">
                      Official UPI ID: <strong className="text-gold">{config.upi_id}</strong>
                    </p>
                  )}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="tx_ref" className="text-xs font-medium text-ivory">
                      Transaction Reference / UTR Number *
                    </label>
                    <input
                      id="tx_ref"
                      type="text"
                      value={transactionRef}
                      onChange={(e) => setTransactionRef(e.target.value)}
                      placeholder="Enter 12-digit UTR or payment reference"
                      className="w-full rounded-md border border-antique-gold/40 bg-surface px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="proof_file" className="text-xs font-medium text-ivory">
                      Payment Receipt / Screenshot (Optional)
                    </label>
                    <label className="flex items-center gap-2 border border-dashed border-antique-gold/50 bg-surface px-4 py-3 text-xs text-ivory-muted rounded-md cursor-pointer hover:border-gold">
                      <Upload className="h-4 w-4 text-gold" />
                      <span>{proofFileName || 'Choose PNG, JPG, or PDF receipt'}</span>
                      <input
                        id="proof_file"
                        type="file"
                        accept=".png,.jpg,.jpeg,.pdf"
                        className="hidden"
                        onChange={(e) => setProofFileName(e.target.files?.[0]?.name || '')}
                      />
                    </label>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3 border border-antique-gold/40 bg-obsidian p-5 rounded-md text-xs text-ivory-muted">
                  <CreditCard className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                  <p>
                    Online Razorpay checkout is invoked securely via the <code className="text-champagne">create-razorpay-order</code> server function after reviewing your registration. Confirmation occurs only after HMAC-verified webhook receipt.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* STEP 6 — REVIEW & CONFIRMATION */}
          {step === 6 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-champagne">Review & Confirm</h2>
                <p className="text-xs text-ivory-muted mt-1">
                  Verify all information before submitting. Your unique Registration ID will be issued immediately upon server acceptance.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border border-antique-gold/30 bg-obsidian p-5 rounded-md">
                <div>
                  <p className="text-xs text-ivory-muted">Participant</p>
                  <p className="font-medium text-ivory mt-0.5">{fullName}</p>
                  <p className="text-xs text-ivory-muted">{email} · {phone}</p>
                </div>
                <div>
                  <p className="text-xs text-ivory-muted">Institution</p>
                  <p className="font-medium text-ivory mt-0.5">{collegeName}</p>
                  <p className="text-xs text-ivory-muted">
                    {degree} · {department} ({yearOfStudy})
                  </p>
                </div>
                <div className="sm:col-span-2 border-t border-antique-gold/20 pt-3">
                  <p className="text-xs text-ivory-muted mb-2">Selected Competitions</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedEvents.map((e) => (
                      <span
                        key={e.id}
                        className="border border-gold/45 bg-surface px-3 py-1 text-xs text-champagne rounded-sm"
                      >
                        {e.title} — {e.subtitle}
                      </span>
                    ))}
                  </div>
                </div>
                {hasTeamEvents && (
                  <div className="sm:col-span-2 border-t border-antique-gold/20 pt-3 space-y-2">
                    <p className="text-xs text-ivory-muted">Teams</p>
                    {teamEvents.map((evt) => {
                      const t = teamsMap[evt.id];
                      return (
                        <p key={evt.id} className="text-xs text-ivory">
                          <strong className="text-gold">{evt.title}:</strong> {t?.team_name} ({t?.members.length} members)
                        </p>
                      );
                    })}
                  </div>
                )}
              </div>

              <label className="flex items-start gap-3 text-xs text-ivory cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentAccepted}
                  onChange={(e) => setConsentAccepted(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-gold"
                />
                <span className="leading-relaxed text-ivory-muted">
                  I confirm that the above details are accurate, I agree to abide by the{' '}
                  <strong className="text-ivory">AVIAN 2027 Royal Code</strong>, and I consent to the{' '}
                  <strong className="text-ivory">Privacy Policy</strong> for event administration and certificate issuance.
                </span>
              </label>
            </div>
          )}

          {/* Footer Navigation — Sticky thumb-friendly bar on mobile */}
          <div className="sticky bottom-[66px] sm:static z-20 -mx-4 sm:mx-0 px-4 sm:px-0 py-3 sm:py-0 sm:pt-5 bg-surface/95 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none border-t border-antique-gold/30 flex items-center justify-between gap-3">
            {step > 1 ? (
              <button
                type="button"
                onClick={goBack}
                className="inline-flex items-center justify-center gap-2 border border-antique-gold/50 bg-obsidian px-4 sm:px-5 py-3 sm:py-2.5 text-xs font-semibold uppercase tracking-wider text-champagne rounded-md hover:border-gold active:scale-[0.98] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
            ) : (
              <span />
            )}

            {step < 6 ? (
              <button
                type="button"
                onClick={goNext}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-gold-metallic px-6 py-3 sm:py-2.5 text-xs font-bold uppercase tracking-wider text-obsidian rounded-md hover:brightness-110 active:scale-[0.98] cursor-pointer"
              >
                Continue <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmit}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-gold-metallic px-6 sm:px-7 py-3 text-xs font-bold uppercase tracking-wider text-obsidian rounded-md hover:brightness-110 active:scale-[0.98] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? 'Submitting…' : 'Confirm & Generate Pass'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
