import { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { Camera, CameraOff, CheckCircle2, AlertTriangle, XCircle, Search } from 'lucide-react';
import { avianService } from '@/services/avianService';
import type { PassVerificationResponse } from '@/types/avian';

export function AdminScannerPage() {
  const [scanning, setScanning] = useState(false);
  const [manualInput, setManualInput] = useState('');
  const [result, setResult] = useState<PassVerificationResponse | null>(null);
  const [cameraError, setCameraError] = useState('');
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const lastScannedRef = useRef<string>('');

  const processToken = async (raw: string, method: 'qr_scan' | 'manual_id') => {
    if (!raw.trim()) return;
    const res = await avianService.verifyPass(raw.trim(), true, method);
    setResult(res);
  };

  const startCamera = async () => {
    setCameraError('');
    try {
      const scanner = new Html5Qrcode('avian-qr-reader');
      scannerRef.current = scanner;
      await scanner.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 240, height: 240 } },
        (decodedText) => {
          if (decodedText === lastScannedRef.current) return;
          lastScannedRef.current = decodedText;
          void processToken(decodedText, 'qr_scan');
          window.setTimeout(() => {
            lastScannedRef.current = '';
          }, 3000);
        },
        () => {}
      );
      setScanning(true);
    } catch (err) {
      setCameraError(
        err instanceof Error
          ? err.message
          : 'Camera unavailable or permission denied. Use Manual Registration ID check-in below.'
      );
    }
  };

  const stopCamera = async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.stop();
        scannerRef.current.clear();
      } catch {
        // ignore
      }
      scannerRef.current = null;
    }
    setScanning(false);
  };

  useEffect(() => {
    return () => {
      void stopCamera();
    };
  }, []);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-champagne">QR Attendance Scanner</h1>
        <p className="text-xs text-ivory-muted mt-1">
          Scan delegate QR passes or enter a Registration ID (e.g., AV27-000001). Duplicate check-ins are blocked automatically.
        </p>
      </div>

      {/* Camera Scanner Box */}
      <div className="bg-surface border border-antique-gold/35 rounded-md p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-champagne">Camera QR Scanner</h2>
          {!scanning ? (
            <button
              type="button"
              onClick={startCamera}
              className="inline-flex items-center gap-2 bg-gold-metallic px-4 py-2 text-xs font-bold uppercase text-obsidian rounded-md cursor-pointer"
            >
              <Camera className="h-4 w-4" /> Start Camera
            </button>
          ) : (
            <button
              type="button"
              onClick={stopCamera}
              className="inline-flex items-center gap-2 border border-ruby bg-burgundy px-4 py-2 text-xs font-semibold uppercase text-champagne rounded-md cursor-pointer"
            >
              <CameraOff className="h-4 w-4" /> Stop Camera
            </button>
          )}
        </div>

        <div
          id="avian-qr-reader"
          className="min-h-55 w-full rounded-md border border-dashed border-antique-gold/40 bg-obsidian flex items-center justify-center overflow-hidden"
        />

        {cameraError && <p className="text-xs text-[#F06560]">{cameraError}</p>}
      </div>

      {/* Manual Verification Fallback */}
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          await processToken(manualInput, 'manual_id');
        }}
        className="bg-surface border border-antique-gold/35 rounded-md p-5 space-y-3"
      >
        <label htmlFor="manual-reg-id" className="block text-sm font-semibold text-champagne">
          Manual Registration ID Check-In
        </label>
        <div className="flex gap-2">
          <input
            id="manual-reg-id"
            type="text"
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
            placeholder="AV27-000001 or verification token"
            className="flex-1 rounded-md border border-antique-gold/40 bg-obsidian px-3.5 py-2 text-sm text-ivory focus:border-gold focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 bg-gold-metallic px-5 py-2 text-xs font-bold uppercase text-obsidian rounded-md cursor-pointer"
          >
            <Search className="h-4 w-4" /> Verify & Check In
          </button>
        </div>
      </form>

      {/* Verification Feedback */}
      {result && (
        <div
          role="status"
          className={`rounded-md border p-5 space-y-3 ${
            result.valid && !result.already_checked_in
              ? 'border-gold bg-surface-elevated'
              : result.already_checked_in
              ? 'border-antique-gold bg-[#261408]'
              : 'border-ruby bg-burgundy/70'
          }`}
        >
          <div className="flex items-center gap-2 font-semibold text-sm">
            {result.valid && !result.already_checked_in ? (
              <CheckCircle2 className="h-5 w-5 text-gold" />
            ) : result.already_checked_in ? (
              <AlertTriangle className="h-5 w-5 text-champagne" />
            ) : (
              <XCircle className="h-5 w-5 text-[#F06560]" />
            )}
            <span className="text-champagne">{result.message}</span>
          </div>

          {result.registration_code && (
            <div className="grid grid-cols-2 gap-2 text-xs border-t border-antique-gold/25 pt-3">
              <div>
                <span className="text-ivory-muted">ID: </span>
                <strong className="text-gold">{result.registration_code}</strong>
              </div>
              <div>
                <span className="text-ivory-muted">Delegate: </span>
                <strong className="text-ivory">{result.participant_name}</strong>
              </div>
              <div className="col-span-2">
                <span className="text-ivory-muted">Institution: </span>
                <span className="text-ivory">{result.college_name}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
