import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SiteProvider } from '@/context/SiteContext';
import { AuthProvider } from '@/context/AuthContext';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';

// Eager public homepage for fastest LCP
import { HomePage } from '@/pages/public/HomePage';

// Route-based code-split public pages
const AboutPage = lazy(() => import('@/pages/public/AboutPage').then((m) => ({ default: m.AboutPage })));
const EventsPage = lazy(() => import('@/pages/public/EventsPage').then((m) => ({ default: m.EventsPage })));
const EventDetailPage = lazy(() => import('@/pages/public/EventDetailPage').then((m) => ({ default: m.EventDetailPage })));
const SchedulePage = lazy(() => import('@/pages/public/SchedulePage').then((m) => ({ default: m.SchedulePage })));
const RulesPage = lazy(() => import('@/pages/public/RulesPage').then((m) => ({ default: m.RulesPage })));
const ResultsPage = lazy(() => import('@/pages/public/ResultsPage').then((m) => ({ default: m.ResultsPage })));
const ContactPage = lazy(() => import('@/pages/public/ContactPage').then((m) => ({ default: m.ContactPage })));
const RegisterPage = lazy(() => import('@/pages/public/RegisterPage').then((m) => ({ default: m.RegisterPage })));
const RegistrationSuccessPage = lazy(() =>
  import('@/pages/public/RegistrationSuccessPage').then((m) => ({ default: m.RegistrationSuccessPage }))
);
const PrivacyPage = lazy(() => import('@/pages/public/LegalPages').then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('@/pages/public/LegalPages').then((m) => ({ default: m.TermsPage })));
const VerifyPassPage = lazy(() => import('@/pages/public/VerifyPassPage').then((m) => ({ default: m.VerifyPassPage })));

// Participant Portal
const ParticipantLoginPage = lazy(() =>
  import('@/pages/participant/ParticipantLoginPage').then((m) => ({ default: m.ParticipantLoginPage }))
);
const ParticipantLayout = lazy(() =>
  import('@/pages/participant/ParticipantPortalPages').then((m) => ({ default: m.ParticipantLayout }))
);
const ParticipantDashboardPage = lazy(() =>
  import('@/pages/participant/ParticipantPortalPages').then((m) => ({ default: m.ParticipantDashboardPage }))
);
const ParticipantRegistrationPage = lazy(() =>
  import('@/pages/participant/ParticipantPortalPages').then((m) => ({ default: m.ParticipantRegistrationPage }))
);
const ParticipantPassPage = lazy(() =>
  import('@/pages/participant/ParticipantPortalPages').then((m) => ({ default: m.ParticipantPassPage }))
);
const ParticipantCertificatesPage = lazy(() =>
  import('@/pages/participant/ParticipantPortalPages').then((m) => ({ default: m.ParticipantCertificatesPage }))
);

// Admin Dashboard
const AdminLoginPage = lazy(() => import('@/pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })));
const AdminLayout = lazy(() => import('@/pages/admin/AdminLayout').then((m) => ({ default: m.AdminLayout })));
const AdminDashboardPage = lazy(() =>
  import('@/pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);
const AdminParticipantsPage = lazy(() =>
  import('@/pages/admin/AdminParticipantsPage').then((m) => ({ default: m.AdminParticipantsPage }))
);
const AdminEventsPage = lazy(() => import('@/pages/admin/AdminEventsPage').then((m) => ({ default: m.AdminEventsPage })));
const AdminScannerPage = lazy(() => import('@/pages/admin/AdminScannerPage').then((m) => ({ default: m.AdminScannerPage })));
const AdminSettingsPage = lazy(() => import('@/pages/admin/AdminSettingsPage').then((m) => ({ default: m.AdminSettingsPage })));
const AdminTeamsPage = lazy(() => import('@/pages/admin/AdminOperationsPages').then((m) => ({ default: m.AdminTeamsPage })));
const AdminPaymentsPage = lazy(() =>
  import('@/pages/admin/AdminOperationsPages').then((m) => ({ default: m.AdminPaymentsPage }))
);
const AdminAttendancePage = lazy(() =>
  import('@/pages/admin/AdminOperationsPages').then((m) => ({ default: m.AdminAttendancePage }))
);
const AdminResultsPage = lazy(() =>
  import('@/pages/admin/AdminOperationsPages').then((m) => ({ default: m.AdminResultsPage }))
);
const AdminCertificatesPage = lazy(() =>
  import('@/pages/admin/AdminOperationsPages').then((m) => ({ default: m.AdminCertificatesPage }))
);
const AdminAnnouncementsPage = lazy(() =>
  import('@/pages/admin/AdminOperationsPages').then((m) => ({ default: m.AdminAnnouncementsPage }))
);

function RouteFallback() {
  return (
    <div className="min-h-[60dvh] flex items-center justify-center bg-obsidian text-gold font-heading text-xs tracking-[0.24em] uppercase">
      Loading Arena…
    </div>
  );
}

export function App() {
  return (
    <SiteProvider>
      <AuthProvider>
        <BrowserRouter>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              {/* Public Routes */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/events" element={<EventsPage />} />
                <Route path="/events/:slug" element={<EventDetailPage />} />
                <Route path="/schedule" element={<SchedulePage />} />
                <Route path="/rules" element={<RulesPage />} />
                <Route path="/results" element={<ResultsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/registration/success" element={<RegistrationSuccessPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/verify/:token" element={<VerifyPassPage />} />
              </Route>

              {/* Participant Portal */}
              <Route path="/participant/login" element={<ParticipantLoginPage />} />
              <Route
                path="/participant"
                element={
                  <ProtectedRoute allowedRoles={['participant']} redirectTo="/participant/login">
                    <ParticipantLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="/participant/dashboard" replace />} />
                <Route path="dashboard" element={<ParticipantDashboardPage />} />
                <Route path="registration" element={<ParticipantRegistrationPage />} />
                <Route path="pass" element={<ParticipantPassPage />} />
                <Route path="certificates" element={<ParticipantCertificatesPage />} />
              </Route>

              {/* Admin & Staff Console */}
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute
                    allowedRoles={['super_admin', 'faculty_coordinator', 'student_coordinator', 'volunteer']}
                    redirectTo="/admin/login"
                  >
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route
                  path="dashboard"
                  element={
                    <ProtectedRoute
                      allowedRoles={['super_admin', 'faculty_coordinator', 'student_coordinator']}
                      redirectTo="/admin/scanner"
                    >
                      <AdminDashboardPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="participants"
                  element={
                    <ProtectedRoute
                      allowedRoles={['super_admin', 'faculty_coordinator', 'student_coordinator']}
                      redirectTo="/admin/scanner"
                    >
                      <AdminParticipantsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="events"
                  element={
                    <ProtectedRoute
                      allowedRoles={['super_admin', 'faculty_coordinator', 'student_coordinator']}
                      redirectTo="/admin/scanner"
                    >
                      <AdminEventsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="teams"
                  element={
                    <ProtectedRoute
                      allowedRoles={['super_admin', 'faculty_coordinator', 'student_coordinator']}
                      redirectTo="/admin/scanner"
                    >
                      <AdminTeamsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="payments"
                  element={
                    <ProtectedRoute
                      allowedRoles={['super_admin', 'faculty_coordinator']}
                      redirectTo="/admin/dashboard"
                    >
                      <AdminPaymentsPage />
                    </ProtectedRoute>
                  }
                />
                <Route path="attendance" element={<AdminAttendancePage />} />
                <Route path="scanner" element={<AdminScannerPage />} />
                <Route
                  path="results"
                  element={
                    <ProtectedRoute
                      allowedRoles={['super_admin', 'faculty_coordinator', 'student_coordinator']}
                      redirectTo="/admin/scanner"
                    >
                      <AdminResultsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="certificates"
                  element={
                    <ProtectedRoute
                      allowedRoles={['super_admin', 'faculty_coordinator']}
                      redirectTo="/admin/dashboard"
                    >
                      <AdminCertificatesPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="announcements"
                  element={
                    <ProtectedRoute
                      allowedRoles={['super_admin', 'faculty_coordinator']}
                      redirectTo="/admin/dashboard"
                    >
                      <AdminAnnouncementsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="settings"
                  element={
                    <ProtectedRoute
                      allowedRoles={['super_admin', 'faculty_coordinator']}
                      redirectTo="/admin/dashboard"
                    >
                      <AdminSettingsPage />
                    </ProtectedRoute>
                  }
                />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AuthProvider>
    </SiteProvider>
  );
}

export default App;
