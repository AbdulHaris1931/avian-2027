import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { KeyRound, AlertCircle } from 'lucide-react';
import { BRAND_ASSETS } from '@/config/site';
import { useAuth } from '@/context/AuthContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export function ParticipantLoginPage() {
  const { loginParticipant } = useAuth();
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useDocumentMeta({ title: 'Participant Portal Login', noIndex: true });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await loginParticipant(identifier);
      navigate('/participant/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to locate registration.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh flex items-center justify-center bg-obsidian px-4 py-12 font-ui">
      <div className="w-full max-w-md bg-surface border border-antique-gold/40 rounded-md p-8 space-y-6">
        <div className="text-center space-y-2">
          <img src={BRAND_ASSETS.avianCrest} alt="AVIAN 2027" className="mx-auto h-16 w-16 object-contain" />
          <h1 className="font-heading text-xl font-bold text-champagne tracking-[0.12em] uppercase">
            Participant Portal
          </h1>
          <p className="text-xs text-ivory-muted">
            Access your registration status, Digital Event Pass, schedules, announcements, and certificates.
          </p>
        </div>

        {error && (
          <div className="flex items-start gap-2.5 border border-ruby bg-burgundy/70 p-3 text-xs text-ivory rounded-md">
            <AlertCircle className="h-4 w-4 text-[#F06560] shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="participant-id" className="text-xs font-medium text-ivory">
              Registered Email or Registration ID
            </label>
            <input
              id="participant-id"
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="e.g., AV27-000001 or you@college.edu"
              className="w-full rounded-md border border-antique-gold/40 bg-obsidian px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory-muted/55 focus:border-gold focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-gold-metallic py-2.5 text-xs font-bold uppercase tracking-wider text-obsidian rounded-md hover:brightness-110 disabled:opacity-60 cursor-pointer"
          >
            <KeyRound className="h-4 w-4" />
            {loading ? 'Verifying…' : 'Enter Participant Portal'}
          </button>
        </form>

        <div className="border-t border-antique-gold/20 pt-4 text-center space-y-2 text-xs text-ivory-muted">
          <p>
            Demo sample delegate ID: <code className="text-gold">AV27-000001</code>
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/register" className="text-gold hover:underline">
              New Registration
            </Link>
            <span>·</span>
            <Link to="/" className="hover:text-champagne">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
