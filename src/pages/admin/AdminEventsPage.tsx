import { useEffect, useState } from 'react';
import { Plus, ToggleLeft, ToggleRight } from 'lucide-react';
import { avianService } from '@/services/avianService';
import { useSite } from '@/context/SiteContext';
import type { CompetitionEvent } from '@/types/avian';

export function AdminEventsPage() {
  const { refresh } = useSite();
  const [events, setEvents] = useState<CompetitionEvent[]>([]);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState('');
  const [participationType, setParticipationType] = useState<'individual' | 'team'>('individual');
  const [maxCapacity, setMaxCapacity] = useState(50);
  const [feeInr, setFeeInr] = useState(0);
  const [description, setDescription] = useState('');

  const load = async () => {
    const list = await avianService.getEvents(true);
    setEvents(list);
  };

  useEffect(() => {
    void load();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !subtitle.trim() || !category.trim()) return;
    await avianService.saveEvent({
      title: title.trim(),
      subtitle: subtitle.trim(),
      category: category.trim(),
      short_description: description.trim() || `${title} — ${subtitle} competition.`,
      full_description: description.trim() || `${title} — ${subtitle} competition.`,
      participation_type: participationType,
      min_team_size: participationType === 'team' ? 2 : 1,
      max_team_size: participationType === 'team' ? 4 : 1,
      max_capacity: Number(maxCapacity) || 50,
      fee_inr: Number(feeInr) || 0,
      registration_open: true,
    });
    setTitle('');
    setSubtitle('');
    setCategory('');
    setDescription('');
    await load();
    await refresh();
  };

  const toggleOpen = async (evt: CompetitionEvent) => {
    await avianService.saveEvent({ ...evt, registration_open: !evt.registration_open });
    await load();
    await refresh();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-champagne">Event Management</h1>
        <p className="text-xs text-ivory-muted mt-1">
          Create new arenas, configure fees and capacity, and open or close event registration live.
        </p>
      </div>

      {/* Create Event Form */}
      <form
        onSubmit={handleCreate}
        className="bg-surface border border-antique-gold/35 rounded-md p-5 grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        <div className="sm:col-span-3">
          <h2 className="text-sm font-semibold text-champagne">Add New Competition</h2>
        </div>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Event Title (e.g., Strategy Siege)"
          className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
        />
        <input
          type="text"
          required
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          placeholder="Subtitle (e.g., Case Study)"
          className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
        />
        <input
          type="text"
          required
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Category (e.g., Strategy)"
          className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
        />
        <select
          value={participationType}
          onChange={(e) => setParticipationType(e.target.value as 'individual' | 'team')}
          className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
        >
          <option value="individual">Individual</option>
          <option value="team">Team</option>
        </select>
        <input
          type="number"
          min={1}
          value={maxCapacity}
          onChange={(e) => setMaxCapacity(Number(e.target.value))}
          placeholder="Capacity"
          className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
        />
        <input
          type="number"
          min={0}
          value={feeInr}
          onChange={(e) => setFeeInr(Number(e.target.value))}
          placeholder="Fee (INR)"
          className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Short description"
          className="sm:col-span-2 rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 bg-gold-metallic px-4 py-2 text-xs font-bold uppercase text-obsidian rounded-md cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Create Event
        </button>
      </form>

      {/* Event Table */}
      <div className="overflow-x-auto bg-surface border border-antique-gold/30 rounded-md">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-antique-gold/25 bg-[#0D0707] text-ivory-muted uppercase">
            <tr>
              <th className="px-4 py-3">Competition</th>
              <th className="px-4 py-3">Format</th>
              <th className="px-4 py-3">Slot</th>
              <th className="px-4 py-3">Fee</th>
              <th className="px-4 py-3">Capacity</th>
              <th className="px-4 py-3 text-right">Registration</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-antique-gold/15">
            {events.map((e) => (
              <tr key={e.id}>
                <td className="px-4 py-3">
                  <p className="font-medium text-champagne">
                    {e.title} — <span className="text-ivory font-normal">{e.subtitle}</span>
                  </p>
                  <p className="text-[11px] text-ivory-muted">{e.category}</p>
                </td>
                <td className="px-4 py-3 text-ivory capitalize">
                  {e.participation_type} ({e.min_team_size}–{e.max_team_size})
                </td>
                <td className="px-4 py-3 text-ivory-muted">{e.schedule_slot || '—'}</td>
                <td className="px-4 py-3 text-gold">₹{e.fee_inr}</td>
                <td className="px-4 py-3 text-ivory">
                  {e.registered_count} / {e.max_capacity}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => toggleOpen(e)}
                    className="inline-flex items-center gap-1.5 rounded border border-antique-gold/45 px-2.5 py-1 text-[11px] text-champagne hover:border-gold cursor-pointer"
                  >
                    {e.registration_open ? (
                      <>
                        <ToggleRight className="h-4 w-4 text-gold" /> Open
                      </>
                    ) : (
                      <>
                        <ToggleLeft className="h-4 w-4 text-ivory-muted" /> Closed
                      </>
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
