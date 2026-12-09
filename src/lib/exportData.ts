import * as XLSX from 'xlsx';
import type { RegistrationRecord } from '@/types/avian';

function formatRows(registrations: RegistrationRecord[]) {
  return registrations.map((r) => ({
    'Registration ID': r.registration_code,
    'Participant Name': r.participant_name,
    Email: r.email,
    Phone: r.phone,
    College: r.college_name,
    Department: r.department,
    Degree: r.degree,
    Year: r.year_of_study,
    Events: r.event_titles.join('; '),
    Teams: r.teams.map((t) => `${t.team_name} (${t.members.length})`).join('; ') || 'Individual',
    Status: r.status,
    'Payment Mode': r.payment_mode,
    'Payment Status': r.payment_status,
    'Fee (INR)': r.total_fee_inr,
    'Transaction Ref': r.transaction_reference ?? '',
    'Checked In': r.checked_in ? 'Yes' : 'No',
    'Registered At': new Date(r.created_at).toLocaleString('en-IN'),
    'Demo Record': r.is_demo ? 'Yes' : 'No',
  }));
}

export function exportRegistrationsToExcel(registrations: RegistrationRecord[]): void {
  const rows = formatRows(registrations);
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'AVIAN 2027 Registrations');
  XLSX.writeFile(workbook, `AVIAN-2027-Registrations-${new Date().toISOString().slice(0, 10)}.xlsx`);
}

export function exportRegistrationsToCsv(registrations: RegistrationRecord[]): void {
  const rows = formatRows(registrations);
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const csv = XLSX.utils.sheet_to_csv(worksheet);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `AVIAN-2027-Registrations-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
