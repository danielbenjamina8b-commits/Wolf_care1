import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  Camera,
  CheckCircle2,
  ClipboardList,
  Copy,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Trash2,
  Upload,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { DEMO_DISCLAIMER } from '../data/sampleData';

const TABS = [
  { id: 'overview', label: 'Care Summaries', icon: BarChart3 },
  { id: 'wolf', label: 'Wolf Profile', icon: Activity },
  { id: 'care', label: 'Daily Care Logs', icon: ClipboardList },
  { id: 'medical', label: 'Medical Records', icon: Stethoscope },
  { id: 'enrichment', label: 'Enrichment', icon: Sparkles },
  { id: 'staff', label: 'Staff Directory', icon: ShieldCheck },
  { id: 'visitors', label: 'Visitor Records', icon: Users },
  { id: 'gallery', label: 'Gallery Uploads', icon: Camera },
];

export default function AdminDashboard({
  isOpen,
  onClose,
  isFirebaseConfigured,
  currentUser,
  isAuthorizedStaff,
  staffAuthProfile,
  demoAuthenticated,
  onDemoLogin,
  onFirebaseLogin,
  onFirebaseRegister,
  onRefreshAuth,
  onLogout,
  wolfProfile,
  onSaveWolfProfile,
  onUploadImage,
  dailyCareLogs,
  onAddCareLog,
  onDeleteCareLog,
  medicalRecords,
  onAddMedicalRecord,
  onDeleteMedicalRecord,
  enrichmentRecords,
  onAddEnrichmentRecord,
  onDeleteEnrichmentRecord,
  staffMembers,
  onAddStaffMember,
  onToggleStaffStatus,
  onDeleteStaffMember,
  visitorRecords,
  onDeleteVisitorRecord,
  onAddGalleryImage,
}) {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('overview');
  const [authMode, setAuthMode] = useState('login');
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    staffName: '',
    role: 'Trained Wildlife Caretaker',
    contactDetails: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [authLoading, setAuthLoading] = useState(false);
  const [refreshingAuth, setRefreshingAuth] = useState(false);
  const [saving, setSaving] = useState(false);

  // Editable Wolf Profile state
  const [profileForm, setProfileForm] = useState(wolfProfile);
  React.useEffect(() => {
    setProfileForm(wolfProfile);
  }, [wolfProfile]);

  // New Daily Care Log state
  const [careForm, setCareForm] = useState({
    date: new Date().toISOString().split('T')[0],
    feedingRecords: '',
    waterMonitoring: '',
    activityObservations: '',
    behaviourObservations: '',
    caretakerNotes: '',
  });

  // New Medical Record state
  const [medForm, setMedForm] = useState({
    examDate: new Date().toISOString().split('T')[0],
    healthObservations: '',
    treatmentRecords: '',
    vaccinationRecords: '',
    medicationPrescribed: '',
    nextAppointment: '',
  });

  // New Enrichment Record state
  const [enrichmentForm, setEnrichmentForm] = useState({
    activityName: '',
    activityDate: new Date().toISOString().split('T')[0],
    activityDescription: '',
    responseObservations: '',
  });

  // New Staff Member state
  const [staffForm, setStaffForm] = useState({
    staffName: '',
    role: 'Trained Wildlife Caretaker',
    contactDetails: '',
    authorizationStatus: 'Authorized',
  });

  // Gallery upload state
  const [galleryForm, setGalleryForm] = useState({
    title: '',
    category: 'Natural Habitat',
    caption: '',
  });
  const [galleryFile, setGalleryFile] = useState(null);

  const isAuthenticated = Boolean(currentUser || (!isFirebaseConfigured && demoAuthenticated));
  const hasDashboardAccess = Boolean(
    (isFirebaseConfigured && currentUser && isAuthorizedStaff) ||
      (!isFirebaseConfigured && demoAuthenticated)
  );

  // Daily & Monthly care summaries
  const summaryStats = useMemo(() => {
    const currentMonth = new Date().toISOString().slice(0, 7);
    const today = new Date().toISOString().slice(0, 10);
    const logsThisMonth = dailyCareLogs.filter((l) => (l.date || '').startsWith(currentMonth));
    const logsToday = dailyCareLogs.filter((l) => l.date === today);
    const enrichmentThisMonth = enrichmentRecords.filter((e) =>
      (e.activityDate || '').startsWith(currentMonth)
    );
    const totalVisitors = visitorRecords.reduce(
      (sum, v) => sum + (Number(v.visitorCount) || 0),
      0
    );
    const authorizedStaff = staffMembers.filter(
      (s) => s.authorizationStatus === 'Authorized'
    ).length;

    const upcomingAppointment =
      medicalRecords.find((m) => m.nextAppointment)?.nextAppointment || 'Not Scheduled';

    return {
      logsToday: logsToday.length,
      logsThisMonth: logsThisMonth.length,
      enrichmentThisMonth: enrichmentThisMonth.length,
      medicalCount: medicalRecords.length,
      totalVisitors,
      authorizedStaff,
      upcomingAppointment,
    };
  }, [dailyCareLogs, enrichmentRecords, medicalRecords, staffMembers, visitorRecords]);

  if (!isOpen) return null;

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    try {
      await onFirebaseLogin(loginForm.email, loginForm.password);
      showToast('Signed in successfully.', 'success');
      setLoginForm({ email: '', password: '' });
    } catch (err) {
      showToast(err.message || 'Authentication failed.', 'error');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (registerForm.staffName.trim().length < 2) {
      showToast('Please enter your full name (at least 2 characters).', 'error');
      return;
    }
    if (registerForm.password.length < 6) {
      showToast('Password must be at least 6 characters long.', 'error');
      return;
    }
    if (registerForm.password !== registerForm.confirmPassword) {
      showToast('Passwords do not match.', 'error');
      return;
    }
    setAuthLoading(true);
    try {
      await onFirebaseRegister(registerForm.email, registerForm.password, {
        staffName: registerForm.staffName,
        role: registerForm.role,
        contactDetails: registerForm.contactDetails,
      });
      showToast(
        'Staff ID created! Awaiting administrator authorization before accessing protected records.',
        'success'
      );
      setRegisterForm({
        staffName: '',
        role: 'Trained Wildlife Caretaker',
        contactDetails: '',
        email: '',
        password: '',
        confirmPassword: '',
      });
    } catch (err) {
      showToast(err.message || 'Could not create Staff ID.', 'error');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRefreshAuthorization = async () => {
    setRefreshingAuth(true);
    try {
      const authorized = await onRefreshAuth();
      if (authorized) {
        showToast('Authorization confirmed! Admin dashboard unlocked.', 'success');
      } else {
        showToast('Account is still pending administrator authorization.', 'info');
      }
    } catch (err) {
      showToast(err.message || 'Unable to verify authorization status.', 'error');
    } finally {
      setRefreshingAuth(false);
    }
  };

  const handleCopyUid = async (uid) => {
    try {
      await navigator.clipboard.writeText(uid);
      showToast('User UID copied to clipboard.', 'success');
    } catch {
      showToast(`Your UID: ${uid}`, 'info');
    }
  };

  const handleProfileImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSaving(true);
    try {
      const url = await onUploadImage(file, 'wolf_profiles');
      const updated = { ...profileForm, profileImage: url };
      setProfileForm(updated);
      await onSaveWolfProfile(updated);
      showToast('Wolf profile image uploaded and saved.', 'success');
    } catch (err) {
      showToast(err.message || 'Image upload failed.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveWolfProfile({
        ...profileForm,
        recoveryProgress: Number(profileForm.recoveryProgress) || 0,
      });
      showToast('Wolf profile and recovery progress updated.', 'success');
    } catch (err) {
      showToast(err.message || 'Could not update wolf profile.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleCareSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onAddCareLog(careForm);
      showToast('Daily care log added to daily_care_logs.', 'success');
      setCareForm({
        date: new Date().toISOString().split('T')[0],
        feedingRecords: '',
        waterMonitoring: '',
        activityObservations: '',
        behaviourObservations: '',
        caretakerNotes: '',
      });
    } catch (err) {
      showToast(err.message || 'Failed to add care log.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleMedSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onAddMedicalRecord(medForm);
      showToast('Veterinary record added to medical_records.', 'success');
      setMedForm({
        examDate: new Date().toISOString().split('T')[0],
        healthObservations: '',
        treatmentRecords: '',
        vaccinationRecords: '',
        medicationPrescribed: '',
        nextAppointment: '',
      });
    } catch (err) {
      showToast(err.message || 'Failed to add medical record.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleEnrichmentSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onAddEnrichmentRecord(enrichmentForm);
      showToast('Enrichment activity logged in enrichment_records.', 'success');
      setEnrichmentForm({
        activityName: '',
        activityDate: new Date().toISOString().split('T')[0],
        activityDescription: '',
        responseObservations: '',
      });
    } catch (err) {
      showToast(err.message || 'Failed to add enrichment record.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleStaffSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onAddStaffMember(staffForm);
      showToast('Staff member added to staff_members.', 'success');
      setStaffForm({
        staffName: '',
        role: 'Trained Wildlife Caretaker',
        contactDetails: '',
        authorizationStatus: 'Authorized',
      });
    } catch (err) {
      showToast(err.message || 'Failed to add staff member.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleGallerySubmit = async (e) => {
    e.preventDefault();
    if (!galleryFile) {
      showToast('Please select an image file to upload.', 'error');
      return;
    }
    setSaving(true);
    try {
      await onAddGalleryImage(galleryFile, galleryForm);
      showToast('Sanctuary photo uploaded and published to gallery.', 'success');
      setGalleryForm({ title: '', category: 'Natural Habitat', caption: '' });
      setGalleryFile(null);
    } catch (err) {
      showToast(err.message || 'Gallery upload failed.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const toggleMilestone = (idx) => {
    const next = [...(profileForm.milestones || [])];
    next[idx] = { ...next[idx], completed: !next[idx].completed };
    const completedCount = next.filter((m) => m.completed).length;
    const suggestedProgress = next.length
      ? Math.round((completedCount / next.length) * 100)
      : profileForm.recoveryProgress;
    setProfileForm({
      ...profileForm,
      milestones: next,
      recoveryProgress: suggestedProgress,
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Staff Admin Dashboard">
      <motion.div
        className={`modal-panel ${!hasDashboardAccess ? 'modal-panel--narrow' : ''}`}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="admin-header">
          <div>
            <div style={{ fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.09em', color: '#a7bfae' }}>
              {isFirebaseConfigured ? 'Firebase Authenticated Portal' : 'Local Demonstration Preview'}
            </div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.65rem', margin: '0.15rem 0 0' }}>
              Sanctuary Staff Admin Dashboard
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            {isAuthenticated && (
              <button
                type="button"
                className="btn btn--ghost-light btn--sm"
                onClick={async () => {
                  await onLogout();
                  showToast('Signed out of admin dashboard.', 'info');
                }}
              >
                <LogOut size={15} />
                <span>Logout</span>
              </button>
            )}
            <button
              type="button"
              className="btn btn--ghost-light btn--sm"
              onClick={onClose}
              aria-label="Close admin dashboard"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="admin-body">
          {!isAuthenticated ? (
            <div>
              <div className="callout callout--forest" style={{ marginTop: 0, marginBottom: '1.25rem' }}>
                <Lock size={20} style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                <div style={{ fontSize: '0.88rem' }}>
                  <strong>Authorized Staff Only:</strong> Sensitive animal health, daily feeding,
                  and visitor records are protected by Firebase Authentication and Firestore
                  Security Rules. Visitors must never access staff controls.
                </div>
              </div>

              {isFirebaseConfigured ? (
                <div>
                  <div
                    className="tab-bar"
                    role="tablist"
                    aria-label="Authentication Mode"
                    style={{ width: '100%', justifyContent: 'center', marginBottom: '1.25rem' }}
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={authMode === 'login'}
                      className={`tab-btn ${authMode === 'login' ? 'tab-btn--active' : ''}`}
                      onClick={() => setAuthMode('login')}
                      style={{ flex: 1 }}
                    >
                      <Lock size={14} style={{ marginRight: '0.35rem', verticalAlign: '-2px' }} />
                      Sign In
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={authMode === 'register'}
                      className={`tab-btn ${authMode === 'register' ? 'tab-btn--active' : ''}`}
                      onClick={() => setAuthMode('register')}
                      style={{ flex: 1 }}
                    >
                      <UserPlus size={14} style={{ marginRight: '0.35rem', verticalAlign: '-2px' }} />
                      Create Staff ID
                    </button>
                  </div>

                  {authMode === 'login' ? (
                    <form onSubmit={handleLoginSubmit} className="form-grid">
                      <div className="form-field">
                        <label htmlFor="adminEmail">Staff Email</label>
                        <input
                          id="adminEmail"
                          type="email"
                          className="form-control"
                          placeholder="vet@sanctuary.org"
                          value={loginForm.email}
                          onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                          required
                        />
                      </div>
                      <div className="form-field">
                        <label htmlFor="adminPass">Password</label>
                        <input
                          id="adminPass"
                          type="password"
                          className="form-control"
                          placeholder="Enter staff password"
                          value={loginForm.password}
                          onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                          required
                        />
                      </div>
                      <button type="submit" className="btn btn--primary" disabled={authLoading}>
                        {authLoading ? <span className="spinner" /> : <Lock size={16} />}
                        <span>{authLoading ? 'Authenticating...' : 'Sign In with Firebase Auth'}</span>
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleRegisterSubmit} className="form-grid">
                      <div className="form-field">
                        <label htmlFor="regName">Full Name</label>
                        <input
                          id="regName"
                          type="text"
                          className="form-control"
                          placeholder="e.g., Dr. Kavya Ramanathan"
                          value={registerForm.staffName}
                          onChange={(e) =>
                            setRegisterForm({ ...registerForm, staffName: e.target.value })
                          }
                          required
                        />
                      </div>

                      <div className="grid-2" style={{ gap: '0.85rem' }}>
                        <div className="form-field">
                          <label htmlFor="regRole">Sanctuary Role</label>
                          <select
                            id="regRole"
                            className="form-control"
                            value={registerForm.role}
                            onChange={(e) =>
                              setRegisterForm({ ...registerForm, role: e.target.value })
                            }
                          >
                            <option>Lead Wildlife Veterinarian</option>
                            <option>Animal Behavior Specialist</option>
                            <option>Trained Wildlife Caretaker</option>
                            <option>Containment &amp; Facility Engineer</option>
                          </select>
                        </div>

                        <div className="form-field">
                          <label htmlFor="regContact">Phone / Contact</label>
                          <input
                            id="regContact"
                            type="text"
                            className="form-control"
                            placeholder="+91-98..."
                            value={registerForm.contactDetails}
                            onChange={(e) =>
                              setRegisterForm({ ...registerForm, contactDetails: e.target.value })
                            }
                            required
                          />
                        </div>
                      </div>

                      <div className="form-field">
                        <label htmlFor="regEmail">Staff Email</label>
                        <input
                          id="regEmail"
                          type="email"
                          className="form-control"
                          placeholder="staff@sanctuary.org"
                          value={registerForm.email}
                          onChange={(e) =>
                            setRegisterForm({ ...registerForm, email: e.target.value })
                          }
                          required
                        />
                      </div>

                      <div className="grid-2" style={{ gap: '0.85rem' }}>
                        <div className="form-field">
                          <label htmlFor="regPass">Password (min 6 chars)</label>
                          <input
                            id="regPass"
                            type="password"
                            minLength={6}
                            className="form-control"
                            placeholder="Create password"
                            value={registerForm.password}
                            onChange={(e) =>
                              setRegisterForm({ ...registerForm, password: e.target.value })
                            }
                            required
                          />
                        </div>
                        <div className="form-field">
                          <label htmlFor="regConfirm">Confirm Password</label>
                          <input
                            id="regConfirm"
                            type="password"
                            minLength={6}
                            className="form-control"
                            placeholder="Repeat password"
                            value={registerForm.confirmPassword}
                            onChange={(e) =>
                              setRegisterForm({
                                ...registerForm,
                                confirmPassword: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                      </div>

                      <div
                        style={{
                          fontSize: '0.8rem',
                          color: 'var(--text-secondary)',
                          background: 'var(--beige-100)',
                          padding: '0.7rem 0.85rem',
                          borderRadius: '8px',
                        }}
                      >
                        New IDs are created with status <strong>Pending Verification</strong> and
                        must be approved before accessing sensitive animal or visitor records.
                      </div>

                      <button type="submit" className="btn btn--primary" disabled={authLoading}>
                        {authLoading ? <span className="spinner" /> : <UserPlus size={16} />}
                        <span>{authLoading ? 'Creating Staff ID...' : 'Create Staff ID'}</span>
                      </button>
                    </form>
                  )}
                </div>
              ) : (
                <div>
                  <div className="callout callout--warning" style={{ marginTop: 0, marginBottom: '1.2rem' }}>
                    <div style={{ fontSize: '0.88rem' }}>
                      <strong>Firebase Environment Not Configured:</strong> Add your{' '}
                      <code>VITE_FIREBASE_*</code> variables to <code>.env</code> to enable live
                      Firebase Authentication, Firestore, and Storage. Until configured, you can
                      explore the full admin workflow locally using fictional demonstration data.
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn--primary"
                    style={{ width: '100%' }}
                    onClick={() => {
                      onDemoLogin();
                      showToast('Entered Local Staff Preview Mode (fictional sample data).', 'info');
                    }}
                  >
                    <ShieldCheck size={17} />
                    <span>Enter Local Staff Preview (Fictional Demo Data)</span>
                  </button>
                </div>
              )}
            </div>
          ) : !hasDashboardAccess ? (
            <div className="form-grid">
              <div className="callout callout--warning" style={{ marginTop: 0 }}>
                <ShieldCheck size={22} style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                <div style={{ fontSize: '0.9rem' }}>
                  <strong>
                    ID Status: {staffAuthProfile?.authorizationStatus || 'Pending Verification'}
                  </strong>
                  <p style={{ margin: '0.35rem 0 0' }}>
                    Your Firebase account is signed in, but sensitive animal medical, care, and
                    visitor records remain restricted until your Staff ID is marked{' '}
                    <code>Authorized</code>.
                  </p>
                </div>
              </div>

              <div className="card" style={{ display: 'grid', gap: '0.55rem', fontSize: '0.9rem' }}>
                <div>
                  <strong>Staff Name:</strong>{' '}
                  {staffAuthProfile?.staffName || currentUser?.displayName || 'Registered Staff'}
                </div>
                <div>
                  <strong>Email:</strong> {currentUser?.email}
                </div>
                <div>
                  <strong>Role:</strong> {staffAuthProfile?.role || 'Staff Applicant'}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
                  <span>
                    <strong>User UID:</strong> <code>{currentUser?.uid}</code>
                  </span>
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={() => handleCopyUid(currentUser?.uid || '')}
                  >
                    <Copy size={13} />
                    <span>Copy UID</span>
                  </button>
                </div>
              </div>

              <div
                style={{
                  fontSize: '0.84rem',
                  color: 'var(--text-secondary)',
                  background: 'var(--beige-100)',
                  padding: '0.85rem 1rem',
                  borderRadius: '10px',
                }}
              >
                <strong>How to Activate Access:</strong> Ask an existing Authorized Admin to click{' '}
                <em>Authorize</em> next to your name in <strong>Staff Directory</strong>, or open{' '}
                <strong>Firebase Console → Firestore Database → staff_members → {currentUser?.uid}</strong>{' '}
                and set <code>authorizationStatus</code> to <code>Authorized</code>.
              </div>

              <button
                type="button"
                className="btn btn--primary"
                onClick={handleRefreshAuthorization}
                disabled={refreshingAuth}
              >
                {refreshingAuth ? <span className="spinner" /> : <RefreshCw size={16} />}
                <span>
                  {refreshingAuth ? 'Checking Status...' : 'Check Authorization Status'}
                </span>
              </button>
            </div>
          ) : (
            <div>
              {!isFirebaseConfigured && (
                <div className="callout callout--warning" style={{ marginTop: 0, marginBottom: '1.25rem' }}>
                  <div style={{ fontSize: '0.84rem' }}>{DEMO_DISCLAIMER}</div>
                </div>
              )}

              <div className="admin-nav" role="tablist" aria-label="Admin Sections">
                {TABS.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab.id}
                      className={`admin-tab ${activeTab === tab.id ? 'admin-tab--active' : ''}`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      <Icon size={15} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* TAB 1: OVERVIEW & CARE SUMMARIES */}
              {activeTab === 'overview' && (
                <div>
                  <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
                    <div className="card">
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                        LOGS TODAY / THIS MONTH
                      </div>
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 700, color: 'var(--forest-800)' }}>
                        {summaryStats.logsToday} / {summaryStats.logsThisMonth}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Total stored: {dailyCareLogs.length} entries
                      </div>
                    </div>

                    <div className="card">
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                        ENRICHMENT THIS MONTH
                      </div>
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 700, color: 'var(--forest-800)' }}>
                        {summaryStats.enrichmentThisMonth}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Total sessions: {enrichmentRecords.length}
                      </div>
                    </div>

                    <div className="card">
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                        MEDICAL EXAMS &amp; NEXT VET
                      </div>
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.55rem', fontWeight: 700, color: 'var(--forest-800)' }}>
                        {summaryStats.upcomingAppointment}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        {summaryStats.medicalCount} veterinary records logged
                      </div>
                    </div>

                    <div className="card">
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                        STAFF &amp; VISITOR LOGS
                      </div>
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 700, color: 'var(--forest-800)' }}>
                        {summaryStats.authorizedStaff} / {summaryStats.totalVisitors}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Authorized staff / logged visitors
                      </div>
                    </div>
                  </div>

                  <div className="card">
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', margin: '0 0 0.75rem' }}>
                      Latest Recovery &amp; Daily Care Digest
                    </h3>
                    <p style={{ margin: '0 0 0.75rem', fontSize: '0.92rem' }}>
                      <strong>Wolf:</strong> {wolfProfile.wolfName} ({wolfProfile.recoveryProgress}% recovery progress)
                    </p>
                    {dailyCareLogs[0] ? (
                      <div style={{ background: 'var(--beige-100)', padding: '1rem', borderRadius: '10px', fontSize: '0.88rem' }}>
                        <div><strong>Most Recent Log ({dailyCareLogs[0].date}):</strong></div>
                        <div>Feeding: {dailyCareLogs[0].feedingRecords}</div>
                        <div>Behaviour: {dailyCareLogs[0].behaviourObservations}</div>
                      </div>
                    ) : (
                      <p style={{ color: 'var(--text-muted)' }}>No daily care logs recorded yet.</p>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: WOLF PROFILE */}
              {activeTab === 'wolf' && (
                <form onSubmit={handleProfileSubmit} className="card form-grid">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center' }}>
                    <img
                      src={profileForm.profileImage || '/images/hero-wolf.jpg'}
                      alt="Wolf profile preview"
                      style={{ width: '96px', height: '96px', borderRadius: '14px', objectFit: 'cover' }}
                    />
                    <div className="form-field">
                      <label htmlFor="profileImgUpload">
                        Upload Profile Photo ({isFirebaseConfigured ? 'Firebase Storage' : 'Local Preview'})
                      </label>
                      <input
                        id="profileImgUpload"
                        type="file"
                        accept="image/*"
                        onChange={handleProfileImageChange}
                      />
                    </div>
                  </div>

                  <div className="grid-2">
                    <div className="form-field">
                      <label htmlFor="wpName">Wolf Name</label>
                      <input
                        id="wpName"
                        className="form-control"
                        value={profileForm.wolfName || ''}
                        onChange={(e) => setProfileForm({ ...profileForm, wolfName: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="wpAge">Estimated Age</label>
                      <input
                        id="wpAge"
                        className="form-control"
                        value={profileForm.age || ''}
                        onChange={(e) => setProfileForm({ ...profileForm, age: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid-2">
                    <div className="form-field">
                      <label htmlFor="wpRescueDate">Rescue Date</label>
                      <input
                        id="wpRescueDate"
                        type="date"
                        className="form-control"
                        value={profileForm.rescueDate || ''}
                        onChange={(e) => setProfileForm({ ...profileForm, rescueDate: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="wpProgress">Recovery Progress ({profileForm.recoveryProgress}%)</label>
                      <input
                        id="wpProgress"
                        type="range"
                        min={0}
                        max={100}
                        value={profileForm.recoveryProgress || 0}
                        onChange={(e) =>
                          setProfileForm({ ...profileForm, recoveryProgress: Number(e.target.value) })
                        }
                      />
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="wpHealth">Current Health Status</label>
                    <input
                      id="wpHealth"
                      className="form-control"
                      value={profileForm.currentHealthStatus || ''}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, currentHealthStatus: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="wpBg">Rescue Background</label>
                    <textarea
                      id="wpBg"
                      rows={3}
                      className="form-control"
                      value={profileForm.rescueBackground || ''}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, rescueBackground: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.86rem', marginBottom: '0.5rem' }}>
                      Recovery Milestones
                    </div>
                    <div style={{ display: 'grid', gap: '0.45rem' }}>
                      {(profileForm.milestones || []).map((m, idx) => (
                        <label key={m.label} className="checkbox-row">
                          <input
                            type="checkbox"
                            checked={m.completed}
                            onChange={() => toggleMilestone(idx)}
                          />
                          <span>{m.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button type="submit" className="btn btn--primary" disabled={saving}>
                    <CheckCircle2 size={16} />
                    <span>{saving ? 'Saving...' : 'Save Wolf Profile'}</span>
                  </button>
                </form>
              )}

              {/* TAB 3: DAILY CARE LOGS */}
              {activeTab === 'care' && (
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                  <form onSubmit={handleCareSubmit} className="card form-grid">
                    <h3 style={{ fontFamily: 'var(--font-serif)', margin: 0 }}>Add Daily Care Log</h3>
                    <div className="grid-2">
                      <div className="form-field">
                        <label>Date</label>
                        <input
                          type="date"
                          className="form-control"
                          value={careForm.date}
                          onChange={(e) => setCareForm({ ...careForm, date: e.target.value })}
                          required
                        />
                      </div>
                      <div className="form-field">
                        <label>Water Monitoring</label>
                        <input
                          className="form-control"
                          placeholder="Water intake & sanitation status"
                          value={careForm.waterMonitoring}
                          onChange={(e) =>
                            setCareForm({ ...careForm, waterMonitoring: e.target.value })
                          }
                          required
                        />
                      </div>
                    </div>
                    <div className="form-field">
                      <label>Feeding Records</label>
                      <input
                        className="form-control"
                        placeholder="Species-appropriate ration & intake"
                        value={careForm.feedingRecords}
                        onChange={(e) =>
                          setCareForm({ ...careForm, feedingRecords: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="grid-2">
                      <div className="form-field">
                        <label>Activity Observations</label>
                        <input
                          className="form-control"
                          value={careForm.activityObservations}
                          onChange={(e) =>
                            setCareForm({ ...careForm, activityObservations: e.target.value })
                          }
                          required
                        />
                      </div>
                      <div className="form-field">
                        <label>Behaviour Observations</label>
                        <input
                          className="form-control"
                          value={careForm.behaviourObservations}
                          onChange={(e) =>
                            setCareForm({ ...careForm, behaviourObservations: e.target.value })
                          }
                          required
                        />
                      </div>
                    </div>
                    <div className="form-field">
                      <label>Caretaker Notes</label>
                      <textarea
                        rows={2}
                        className="form-control"
                        value={careForm.caretakerNotes}
                        onChange={(e) =>
                          setCareForm({ ...careForm, caretakerNotes: e.target.value })
                        }
                      />
                    </div>
                    <button type="submit" className="btn btn--primary" disabled={saving}>
                      <Plus size={16} />
                      <span>Record Daily Care Log</span>
                    </button>
                  </form>

                  <div className="data-table-wrap">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Feeding &amp; Water</th>
                          <th>Activity &amp; Behaviour</th>
                          <th>Caretaker Notes</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dailyCareLogs.map((log) => (
                          <tr key={log.id}>
                            <td style={{ whiteSpace: 'nowrap', fontWeight: 600 }}>{log.date}</td>
                            <td>
                              <div>{log.feedingRecords}</div>
                              <div style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                                Water: {log.waterMonitoring}
                              </div>
                            </td>
                            <td>
                              <div>{log.activityObservations}</div>
                              <div style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                                Behaviour: {log.behaviourObservations}
                              </div>
                            </td>
                            <td>{log.caretakerNotes}</td>
                            <td>
                              <button
                                type="button"
                                className="btn btn--outline btn--sm"
                                onClick={() => onDeleteCareLog(log.id)}
                                aria-label="Delete care log"
                              >
                                <Trash2 size={14} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 4: MEDICAL RECORDS */}
              {activeTab === 'medical' && (
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                  <form onSubmit={handleMedSubmit} className="card form-grid">
                    <h3 style={{ fontFamily: 'var(--font-serif)', margin: 0 }}>
                      Add Veterinary Medical Record
                    </h3>
                    <div className="grid-2">
                      <div className="form-field">
                        <label>Veterinary Exam Date</label>
                        <input
                          type="date"
                          className="form-control"
                          value={medForm.examDate}
                          onChange={(e) => setMedForm({ ...medForm, examDate: e.target.value })}
                          required
                        />
                      </div>
                      <div className="form-field">
                        <label>Next Appointment</label>
                        <input
                          type="date"
                          className="form-control"
                          value={medForm.nextAppointment}
                          onChange={(e) =>
                            setMedForm({ ...medForm, nextAppointment: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <div className="form-field">
                      <label>Health Observations</label>
                      <input
                        className="form-control"
                        value={medForm.healthObservations}
                        onChange={(e) =>
                          setMedForm({ ...medForm, healthObservations: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="grid-2">
                      <div className="form-field">
                        <label>Treatment Records</label>
                        <input
                          className="form-control"
                          value={medForm.treatmentRecords}
                          onChange={(e) =>
                            setMedForm({ ...medForm, treatmentRecords: e.target.value })
                          }
                          required
                        />
                      </div>
                      <div className="form-field">
                        <label>Vaccination Records</label>
                        <input
                          className="form-control"
                          value={medForm.vaccinationRecords}
                          onChange={(e) =>
                            setMedForm({ ...medForm, vaccinationRecords: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <div className="form-field">
                      <label>Medication Prescribed by Veterinarian</label>
                      <input
                        className="form-control"
                        value={medForm.medicationPrescribed}
                        onChange={(e) =>
                          setMedForm({ ...medForm, medicationPrescribed: e.target.value })
                        }
                      />
                    </div>
                    <button type="submit" className="btn btn--primary" disabled={saving}>
                      <Plus size={16} />
                      <span>Save Medical Record</span>
                    </button>
                  </form>

                  <div className="data-table-wrap">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Exam Date</th>
                          <th>Observations &amp; Treatment</th>
                          <th>Vaccination &amp; Medication</th>
                          <th>Next Appt</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {medicalRecords.map((rec) => (
                          <tr key={rec.id}>
                            <td style={{ whiteSpace: 'nowrap', fontWeight: 600 }}>{rec.examDate}</td>
                            <td>
                              <div>{rec.healthObservations}</div>
                              <div style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                                Treatment: {rec.treatmentRecords}
                              </div>
                            </td>
                            <td>
                              <div>Vaccine: {rec.vaccinationRecords || '—'}</div>
                              <div style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                                Rx: {rec.medicationPrescribed || 'None'}
                              </div>
                            </td>
                            <td style={{ whiteSpace: 'nowrap' }}>{rec.nextAppointment || '—'}</td>
                            <td>
                              <button
                                type="button"
                                className="btn btn--outline btn--sm"
                                onClick={() => onDeleteMedicalRecord(rec.id)}
                                aria-label="Delete medical record"
                              >
                                <Trash2 size={14} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 5: ENRICHMENT RECORDS */}
              {activeTab === 'enrichment' && (
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                  <form onSubmit={handleEnrichmentSubmit} className="card form-grid">
                    <h3 style={{ fontFamily: 'var(--font-serif)', margin: 0 }}>
                      Log Enrichment Session
                    </h3>
                    <div className="grid-2">
                      <div className="form-field">
                        <label>Activity Name</label>
                        <input
                          className="form-control"
                          placeholder="e.g., Pine Bark Scent Trail"
                          value={enrichmentForm.activityName}
                          onChange={(e) =>
                            setEnrichmentForm({ ...enrichmentForm, activityName: e.target.value })
                          }
                          required
                        />
                      </div>
                      <div className="form-field">
                        <label>Activity Date</label>
                        <input
                          type="date"
                          className="form-control"
                          value={enrichmentForm.activityDate}
                          onChange={(e) =>
                            setEnrichmentForm({ ...enrichmentForm, activityDate: e.target.value })
                          }
                          required
                        />
                      </div>
                    </div>
                    <div className="form-field">
                      <label>Activity Description</label>
                      <input
                        className="form-control"
                        value={enrichmentForm.activityDescription}
                        onChange={(e) =>
                          setEnrichmentForm({
                            ...enrichmentForm,
                            activityDescription: e.target.value,
                          })
                        }
                        required
                      />
                    </div>
                    <div className="form-field">
                      <label>Response &amp; Observations</label>
                      <textarea
                        rows={2}
                        className="form-control"
                        value={enrichmentForm.responseObservations}
                        onChange={(e) =>
                          setEnrichmentForm({
                            ...enrichmentForm,
                            responseObservations: e.target.value,
                          })
                        }
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn--primary" disabled={saving}>
                      <Plus size={16} />
                      <span>Save Enrichment Record</span>
                    </button>
                  </form>

                  <div className="data-table-wrap">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Activity</th>
                          <th>Description</th>
                          <th>Wolf Response</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {enrichmentRecords.map((item) => (
                          <tr key={item.id}>
                            <td style={{ whiteSpace: 'nowrap' }}>{item.activityDate}</td>
                            <td style={{ fontWeight: 600 }}>{item.activityName}</td>
                            <td>{item.activityDescription}</td>
                            <td>{item.responseObservations}</td>
                            <td>
                              <button
                                type="button"
                                className="btn btn--outline btn--sm"
                                onClick={() => onDeleteEnrichmentRecord(item.id)}
                                aria-label="Delete enrichment record"
                              >
                                <Trash2 size={14} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 6: STAFF MEMBERS */}
              {activeTab === 'staff' && (
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                  <form onSubmit={handleStaffSubmit} className="card form-grid">
                    <h3 style={{ fontFamily: 'var(--font-serif)', margin: 0 }}>
                      Register Authorized Staff Member
                    </h3>
                    <div className="grid-2">
                      <div className="form-field">
                        <label>Staff Name</label>
                        <input
                          className="form-control"
                          value={staffForm.staffName}
                          onChange={(e) => setStaffForm({ ...staffForm, staffName: e.target.value })}
                          required
                        />
                      </div>
                      <div className="form-field">
                        <label>Role</label>
                        <select
                          className="form-control"
                          value={staffForm.role}
                          onChange={(e) => setStaffForm({ ...staffForm, role: e.target.value })}
                        >
                          <option>Lead Wildlife Veterinarian</option>
                          <option>Animal Behavior Specialist</option>
                          <option>Trained Wildlife Caretaker</option>
                          <option>Containment &amp; Facility Engineer</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid-2">
                      <div className="form-field">
                        <label>Contact Details</label>
                        <input
                          className="form-control"
                          placeholder="Phone or institutional email"
                          value={staffForm.contactDetails}
                          onChange={(e) =>
                            setStaffForm({ ...staffForm, contactDetails: e.target.value })
                          }
                          required
                        />
                      </div>
                      <div className="form-field">
                        <label>Authorization Status</label>
                        <select
                          className="form-control"
                          value={staffForm.authorizationStatus}
                          onChange={(e) =>
                            setStaffForm({ ...staffForm, authorizationStatus: e.target.value })
                          }
                        >
                          <option value="Authorized">Authorized</option>
                          <option value="Restricted">Restricted</option>
                          <option value="Pending Verification">Pending Verification</option>
                        </select>
                      </div>
                    </div>
                    <button type="submit" className="btn btn--primary" disabled={saving}>
                      <Plus size={16} />
                      <span>Add Staff Member</span>
                    </button>
                  </form>

                  <div className="data-table-wrap">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Role</th>
                          <th>Contact</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {staffMembers.map((member) => (
                          <tr key={member.id}>
                            <td style={{ fontWeight: 600 }}>{member.staffName}</td>
                            <td>{member.role}</td>
                            <td>{member.contactDetails}</td>
                            <td>
                              <button
                                type="button"
                                className="btn btn--outline btn--sm"
                                onClick={() => onToggleStaffStatus(member)}
                              >
                                {member.authorizationStatus}
                              </button>
                            </td>
                            <td>
                              <button
                                type="button"
                                className="btn btn--outline btn--sm"
                                onClick={() => onDeleteStaffMember(member.id)}
                                aria-label="Remove staff member"
                              >
                                <Trash2 size={14} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 7: VISITOR RECORDS */}
              {activeTab === 'visitors' && (
                <div className="data-table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Visitor / Organization</th>
                        <th>Visit Date</th>
                        <th>Count</th>
                        <th>Safety Acknowledgement</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visitorRecords.map((vis) => (
                        <tr key={vis.id}>
                          <td style={{ fontWeight: 600 }}>{vis.visitorName}</td>
                          <td>{vis.visitDate}</td>
                          <td>{vis.visitorCount}</td>
                          <td>
                            {vis.safetyAcknowledgement ? 'Signed & Verified' : 'Incomplete'}
                          </td>
                          <td>
                            <button
                              type="button"
                              className="btn btn--outline btn--sm"
                              onClick={() => onDeleteVisitorRecord(vis.id)}
                              aria-label="Delete visitor record"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* TAB 8: GALLERY UPLOADS */}
              {activeTab === 'gallery' && (
                <form onSubmit={handleGallerySubmit} className="card form-grid">
                  <h3 style={{ fontFamily: 'var(--font-serif)', margin: 0 }}>
                    Upload Sanctuary Photo ({isFirebaseConfigured ? 'Firebase Storage' : 'Preview'})
                  </h3>
                  <div className="grid-2">
                    <div className="form-field">
                      <label>Photo Title</label>
                      <input
                        className="form-control"
                        placeholder="e.g., Northern Buffer Fence Inspection"
                        value={galleryForm.title}
                        onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-field">
                      <label>Category</label>
                      <select
                        className="form-control"
                        value={galleryForm.category}
                        onChange={(e) =>
                          setGalleryForm({ ...galleryForm, category: e.target.value })
                        }
                      >
                        <option>Natural Habitat</option>
                        <option>Secure Enclosure</option>
                        <option>Indoor Shelter</option>
                        <option>Enrichment</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-field">
                    <label>Caption</label>
                    <input
                      className="form-control"
                      value={galleryForm.caption}
                      onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label>Select Image File (Max 5 MB)</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setGalleryFile(e.target.files?.[0] || null)}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn--primary" disabled={saving}>
                    <Upload size={16} />
                    <span>{saving ? 'Uploading...' : 'Upload & Publish to Gallery'}</span>
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
