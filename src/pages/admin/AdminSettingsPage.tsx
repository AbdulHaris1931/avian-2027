import { useState } from 'react';
import { Save, CheckCircle2, UserPlus } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { avianService } from '@/services/avianService';
import type { CoordinatorMember, PaymentMode } from '@/types/avian';

export function AdminSettingsPage() {
  const { config, coordinators, refresh } = useSite();
  const [eventDate, setEventDate] = useState(config.event_date ? config.event_date.slice(0, 16) : '');
  const [deadline, setDeadline] = useState(
    config.registration_deadline ? config.registration_deadline.slice(0, 16) : ''
  );
  const [registrationOpen, setRegistrationOpen] = useState(config.registration_open);
  const [paymentMode, setPaymentMode] = useState<PaymentMode>(config.payment_mode);
  const [maxEvents, setMaxEvents] = useState(config.max_events_per_participant);
  const [contactEmail, setContactEmail] = useState(config.contact_email || '');
  const [contactPhone, setContactPhone] = useState(config.contact_phone || '');
  const [brochureUrl, setBrochureUrl] = useState(config.brochure_url || '');
  const [introVideoUrl, setIntroVideoUrl] = useState(config.intro_video_url || '');
  const [upiId, setUpiId] = useState(config.upi_id || '');
  const [prizesSummary, setPrizesSummary] = useState(config.prizes_summary);
  const [saved, setSaved] = useState(false);

  // Add Royal Council member
  const [coordName, setCoordName] = useState('');
  const [coordRole, setCoordRole] = useState('');
  const [coordGroup, setCoordGroup] = useState<CoordinatorMember['group_type']>('faculty');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await avianService.updateSiteConfig({
      event_date: eventDate ? new Date(eventDate).toISOString() : null,
      registration_deadline: deadline ? new Date(deadline).toISOString() : null,
      registration_open: registrationOpen,
      payment_mode: paymentMode,
      max_events_per_participant: Number(maxEvents) || 3,
      contact_email: contactEmail.trim() || null,
      contact_phone: contactPhone.trim() || null,
      brochure_url: brochureUrl.trim() || null,
      intro_video_url: introVideoUrl.trim() || null,
      upi_id: upiId.trim() || null,
      prizes_summary: prizesSummary.trim(),
    });
    await refresh();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3000);
  };

  const handleAddCoordinator = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!coordName.trim() || !coordRole.trim()) return;
    await avianService.saveCoordinator({
      full_name: coordName.trim(),
      designation: coordRole.trim(),
      group_type: coordGroup,
      department: 'Department of Management Studies',
    });
    setCoordName('');
    setCoordRole('');
    await refresh();
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-champagne">Site Configuration & CMS</h1>
        <p className="text-xs text-ivory-muted mt-1">
          Configure official event date (activates live homepage countdown), payment mode, contact info, brochure link, and organizing committee without touching source code.
        </p>
      </div>

      <form onSubmit={handleSave} className="bg-surface border border-antique-gold/35 rounded-md p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-ivory">Official Event Date & Time (Leave empty for Coming Soon)</label>
            <input
              type="datetime-local"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-ivory">Registration Deadline</label>
            <input
              type="datetime-local"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-ivory">Payment Mode</label>
            <select
              value={paymentMode}
              onChange={(e) => setPaymentMode(e.target.value as PaymentMode)}
              className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
            >
              <option value="free">Free Registration</option>
              <option value="manual_verification">Manual Payment Verification (UPI/Bank + UTR)</option>
              <option value="online_razorpay">Online Payment (Razorpay Server-Side)</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-ivory">Max Events per Participant</label>
            <input
              type="number"
              min={1}
              max={8}
              value={maxEvents}
              onChange={(e) => setMaxEvents(Number(e.target.value))}
              className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-ivory">Official Contact Email</label>
            <input
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="avian2027@avasc.edu.in"
              className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-ivory">Official Helpline Number</label>
            <input
              type="text"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              placeholder="+91 ..."
              className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-ivory">Official Brochure PDF URL</label>
            <input
              type="url"
              value={brochureUrl}
              onChange={(e) => setBrochureUrl(e.target.value)}
              placeholder="https://..."
              className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-ivory">Cinematic Intro Video URL (Optional .mp4)</label>
            <input
              type="url"
              value={introVideoUrl}
              onChange={(e) => setIntroVideoUrl(e.target.value)}
              placeholder="/assets/avian-intro.mp4"
              className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-ivory">Official UPI ID (for Manual Verification Mode)</label>
            <input
              type="text"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
            />
          </div>

          <div className="flex items-center gap-3 pt-5">
            <input
              id="reg-open-toggle"
              type="checkbox"
              checked={registrationOpen}
              onChange={(e) => setRegistrationOpen(e.target.checked)}
              className="h-4 w-4 accent-gold"
            />
            <label htmlFor="reg-open-toggle" className="text-xs font-medium text-champagne">
              Registration Portal Open
            </label>
          </div>

          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <label className="text-xs text-ivory">Royal Treasures / Prizes Summary</label>
            <textarea
              rows={2}
              value={prizesSummary}
              onChange={(e) => setPrizesSummary(e.target.value)}
              className="rounded-md border border-antique-gold/35 bg-obsidian p-3 text-xs text-ivory"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-gold-metallic px-5 py-2.5 text-xs font-bold uppercase text-obsidian rounded-md cursor-pointer"
          >
            <Save className="h-4 w-4" /> Save Configuration
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-xs text-gold">
              <CheckCircle2 className="h-4 w-4" /> Settings updated live.
            </span>
          )}
        </div>
      </form>

      {/* Organizing Committee Manager */}
      <form
        onSubmit={handleAddCoordinator}
        className="bg-surface border border-antique-gold/35 rounded-md p-6 space-y-4"
      >
        <h2 className="text-sm font-semibold text-champagne">The Royal Council — Add Official Member</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            required
            value={coordName}
            onChange={(e) => setCoordName(e.target.value)}
            placeholder="Official Full Name"
            className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
          />
          <input
            type="text"
            required
            value={coordRole}
            onChange={(e) => setCoordRole(e.target.value)}
            placeholder="Designation (e.g., Head of Department)"
            className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
          />
          <select
            value={coordGroup}
            onChange={(e) => setCoordGroup(e.target.value as CoordinatorMember['group_type'])}
            className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
          >
            <option value="management">College Management</option>
            <option value="principal">Principal</option>
            <option value="hod">Head of Department</option>
            <option value="faculty">Faculty Coordinator</option>
            <option value="student">Student Coordinator</option>
            <option value="event">Event Coordinator</option>
          </select>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 border border-gold/60 px-4 py-2 text-xs font-semibold text-champagne rounded-md hover:bg-gold hover:text-obsidian cursor-pointer"
        >
          <UserPlus className="h-3.5 w-3.5" /> Add to Royal Council
        </button>

        {coordinators.length > 0 && (
          <div className="pt-3 border-t border-antique-gold/20 space-y-1.5 text-xs">
            {coordinators.map((c) => (
              <p key={c.id} className="text-ivory">
                <strong className="text-gold">{c.full_name}</strong> — {c.designation} ({c.group_type})
              </p>
            ))}
          </div>
        )}
      </form>
    </div>
  );
}
