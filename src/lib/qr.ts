import QRCode from 'qrcode';

export function buildVerificationUrl(token: string): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://avian2027.avasc.edu.in';
  return `${origin}/verify/${encodeURIComponent(token)}`;
}

export async function generatePassQrDataUrl(token: string): Promise<string> {
  const verifyUrl = buildVerificationUrl(token);
  return QRCode.toDataURL(verifyUrl, {
    width: 280,
    margin: 2,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#080505',
      light: '#EEE5D5',
    },
  });
}
