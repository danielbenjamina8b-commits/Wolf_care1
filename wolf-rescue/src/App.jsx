import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ToastProvider, useToast } from './context/ToastContext';
import {
  COLLECTIONS,
  checkStaffAuthorization,
  createRecord,
  fetchCollection,
  registerStaff,
  removeRecord,
  signInStaff,
  signOutStaff,
  subscribeAuth,
  updateRecord,
  uploadSanctuaryImage,
  upsertDocument,
} from './firebase/services';
import { isFirebaseConfigured } from './firebase/config';
import {
  INITIAL_DAILY_CARE_LOGS,
  INITIAL_ENRICHMENT_RECORDS,
  INITIAL_GALLERY_IMAGES,
  INITIAL_MEDICAL_RECORDS,
  INITIAL_STAFF_MEMBERS,
  INITIAL_VISITOR_RECORDS,
  INITIAL_WOLF_PROFILE,
} from './data/sampleData';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EnclosureSection from './components/EnclosureSection';
import LivingSpaceSection from './components/LivingSpaceSection';
import DailyRoutineSection from './components/DailyRoutineSection';
import EnrichmentSection from './components/EnrichmentSection';
import DietVetSection from './components/DietVetSection';
import SafetyProtocolsSection from './components/SafetyProtocolsSection';
import StaffVisitorSection from './components/StaffVisitorSection';
import RegulationsSection from './components/RegulationsSection';
import GallerySection from './components/GallerySection';
import AdminDashboard from './components/AdminDashboard';
import Footer from './components/Footer';

function SanctuaryAppContent({ startAdminOpen = false }) {
  const { showToast } = useToast();
  const [adminOpen, setAdminOpen] = useState(startAdminOpen);
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthorizedStaff, setIsAuthorizedStaff] = useState(false);
  const [staffAuthProfile, setStaffAuthProfile] = useState(null);
  const [demoAuthenticated, setDemoAuthenticated] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  const [wolfProfile, setWolfProfile] = useState(INITIAL_WOLF_PROFILE);
  const [dailyCareLogs, setDailyCareLogs] = useState(INITIAL_DAILY_CARE_LOGS);
  const [medicalRecords, setMedicalRecords] = useState(INITIAL_MEDICAL_RECORDS);
  const [enrichmentRecords, setEnrichmentRecords] = useState(INITIAL_ENRICHMENT_RECORDS);
  const [staffMembers, setStaffMembers] = useState(INITIAL_STAFF_MEMBERS);
  const [visitorRecords, setVisitorRecords] = useState(INITIAL_VISITOR_RECORDS);
  const [galleryImages, setGalleryImages] = useState(INITIAL_GALLERY_IMAGES);

  useEffect(() => {
    const unsub = subscribeAuth(async (user) => {
      setCurrentUser(user);
      if (user && isFirebaseConfigured) {
        const result = await checkStaffAuthorization(user);
        setIsAuthorizedStaff(result.isAuthorized);
        setStaffAuthProfile(result.staffProfile);
      } else {
        setIsAuthorizedStaff(false);
        setStaffAuthProfile(null);
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    let active = true;
    async function loadPublicAndProtected() {
      if (!isFirebaseConfigured) {
        setLoadingData(false);
        return;
      }
      setLoadingData(true);
      try {
        const [profiles, gallery] = await Promise.all([
          fetchCollection(COLLECTIONS.WOLF_PROFILE, 'updatedAt'),
          fetchCollection(COLLECTIONS.GALLERY_IMAGES, 'createdAt'),
        ]);
        if (!active) return;
        if (profiles.length > 0) setWolfProfile(profiles[0]);
        if (gallery.length > 0) setGalleryImages([...gallery, ...INITIAL_GALLERY_IMAGES]);

        if (currentUser && isAuthorizedStaff) {
          const [care, med, enr, staff, visitors] = await Promise.all([
            fetchCollection(COLLECTIONS.DAILY_CARE_LOGS, 'date'),
            fetchCollection(COLLECTIONS.MEDICAL_RECORDS, 'examDate'),
            fetchCollection(COLLECTIONS.ENRICHMENT_RECORDS, 'activityDate'),
            fetchCollection(COLLECTIONS.STAFF_MEMBERS, 'createdAt'),
            fetchCollection(COLLECTIONS.VISITOR_RECORDS, 'visitDate'),
          ]);
          if (!active) return;
          setDailyCareLogs(care);
          setMedicalRecords(med);
          setEnrichmentRecords(enr);
          setStaffMembers(staff);
          setVisitorRecords(visitors);
        }
      } catch (err) {
        if (active) {
          showToast(
            err.message || 'Could not load live Firestore records; displaying sample data.',
            'error'
          );
        }
      } finally {
        if (active) setLoadingData(false);
      }
    }
    loadPublicAndProtected();
    return () => {
      active = false;
    };
  }, [currentUser, isAuthorizedStaff, showToast]);

  const handleUploadImage = async (file, folder) => {
    if (isFirebaseConfigured) {
      return uploadSanctuaryImage(file, folder);
    }
    return URL.createObjectURL(file);
  };

  const handleSaveWolfProfile = async (updatedProfile) => {
    if (isFirebaseConfigured) {
      await upsertDocument(COLLECTIONS.WOLF_PROFILE, updatedProfile.id || 'primary_wolf_01', updatedProfile);
    }
    setWolfProfile(updatedProfile);
  };

  const handleAddCareLog = async (log) => {
    if (isFirebaseConfigured) {
      const saved = await createRecord(COLLECTIONS.DAILY_CARE_LOGS, log);
      setDailyCareLogs((prev) => [saved, ...prev]);
    } else {
      setDailyCareLogs((prev) => [{ id: `log_${Date.now()}`, ...log }, ...prev]);
    }
  };

  const handleDeleteCareLog = async (id) => {
    if (isFirebaseConfigured) {
      await removeRecord(COLLECTIONS.DAILY_CARE_LOGS, id);
    }
    setDailyCareLogs((prev) => prev.filter((item) => item.id !== id));
    showToast('Care log deleted.', 'info');
  };

  const handleAddMedicalRecord = async (record) => {
    if (isFirebaseConfigured) {
      const saved = await createRecord(COLLECTIONS.MEDICAL_RECORDS, record);
      setMedicalRecords((prev) => [saved, ...prev]);
    } else {
      setMedicalRecords((prev) => [{ id: `med_${Date.now()}`, ...record }, ...prev]);
    }
  };

  const handleDeleteMedicalRecord = async (id) => {
    if (isFirebaseConfigured) {
      await removeRecord(COLLECTIONS.MEDICAL_RECORDS, id);
    }
    setMedicalRecords((prev) => prev.filter((item) => item.id !== id));
    showToast('Medical record deleted.', 'info');
  };

  const handleAddEnrichmentRecord = async (record) => {
    if (isFirebaseConfigured) {
      const saved = await createRecord(COLLECTIONS.ENRICHMENT_RECORDS, record);
      setEnrichmentRecords((prev) => [saved, ...prev]);
    } else {
      setEnrichmentRecords((prev) => [{ id: `enr_${Date.now()}`, ...record }, ...prev]);
    }
  };

  const handleDeleteEnrichmentRecord = async (id) => {
    if (isFirebaseConfigured) {
      await removeRecord(COLLECTIONS.ENRICHMENT_RECORDS, id);
    }
    setEnrichmentRecords((prev) => prev.filter((item) => item.id !== id));
    showToast('Enrichment record deleted.', 'info');
  };

  const handleAddStaffMember = async (member) => {
    if (isFirebaseConfigured) {
      const saved = await createRecord(COLLECTIONS.STAFF_MEMBERS, member);
      setStaffMembers((prev) => [saved, ...prev]);
    } else {
      setStaffMembers((prev) => [{ id: `staff_${Date.now()}`, ...member }, ...prev]);
    }
  };

  const handleToggleStaffStatus = async (member) => {
    const nextStatus =
      member.authorizationStatus === 'Authorized' ? 'Restricted' : 'Authorized';
    if (isFirebaseConfigured) {
      await updateRecord(COLLECTIONS.STAFF_MEMBERS, member.id, {
        authorizationStatus: nextStatus,
      });
    }
    setStaffMembers((prev) =>
      prev.map((m) => (m.id === member.id ? { ...m, authorizationStatus: nextStatus } : m))
    );
    showToast(`Staff authorization updated to ${nextStatus}.`, 'success');
  };

  const handleDeleteStaffMember = async (id) => {
    if (isFirebaseConfigured) {
      await removeRecord(COLLECTIONS.STAFF_MEMBERS, id);
    }
    setStaffMembers((prev) => prev.filter((item) => item.id !== id));
    showToast('Staff member removed.', 'info');
  };

  const handleSubmitVisitorRecord = async (record) => {
    if (isFirebaseConfigured) {
      const saved = await createRecord(COLLECTIONS.VISITOR_RECORDS, record);
      if (currentUser) {
        setVisitorRecords((prev) => [saved, ...prev]);
      }
    } else {
      setVisitorRecords((prev) => [{ id: `vis_${Date.now()}`, ...record }, ...prev]);
    }
  };

  const handleDeleteVisitorRecord = async (id) => {
    if (isFirebaseConfigured) {
      await removeRecord(COLLECTIONS.VISITOR_RECORDS, id);
    }
    setVisitorRecords((prev) => prev.filter((item) => item.id !== id));
    showToast('Visitor record removed.', 'info');
  };

  const handleAddGalleryImage = async (file, meta) => {
    const imageUrl = await handleUploadImage(file, 'sanctuary_gallery');
    const payload = { ...meta, imageUrl };
    if (isFirebaseConfigured) {
      const saved = await createRecord(COLLECTIONS.GALLERY_IMAGES, payload);
      setGalleryImages((prev) => [saved, ...prev]);
    } else {
      setGalleryImages((prev) => [{ id: `gal_${Date.now()}`, ...payload }, ...prev]);
    }
  };

  const handleFirebaseRegister = async (email, password, profileDetails) => {
    const result = await registerStaff(email, password, profileDetails);
    setStaffAuthProfile(result.staffRecord);
    setIsAuthorizedStaff(false);
    return result;
  };

  const handleRefreshAuth = async () => {
    if (!currentUser) return false;
    const result = await checkStaffAuthorization(currentUser);
    setIsAuthorizedStaff(result.isAuthorized);
    setStaffAuthProfile(result.staffProfile);
    return result.isAuthorized;
  };

  const handleLogout = async () => {
    if (isFirebaseConfigured) {
      await signOutStaff();
    }
    setIsAuthorizedStaff(false);
    setStaffAuthProfile(null);
    setDemoAuthenticated(false);
  };

  return (
    <>
      <Navbar
        onOpenAdmin={() => setAdminOpen(true)}
        currentUser={currentUser}
        isAuthorizedStaff={isAuthorizedStaff}
        isDemoMode={!isFirebaseConfigured}
      />

      {loadingData && (
        <div
          style={{
            position: 'fixed',
            top: '76px',
            right: '1.25rem',
            zIndex: 850,
            background: 'var(--forest-900)',
            color: '#fff',
            padding: '0.5rem 0.9rem',
            borderRadius: '999px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.82rem',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <span className="spinner" />
          <span>Syncing sanctuary records...</span>
        </div>
      )}

      <main>
        <HeroSection
          wolfProfile={wolfProfile}
          stats={{
            careLogsCount: dailyCareLogs.length,
            enrichmentCount: enrichmentRecords.length,
          }}
          isDemoMode={!isFirebaseConfigured}
        />
        <EnclosureSection />
        <LivingSpaceSection />
        <DailyRoutineSection />
        <EnrichmentSection />
        <DietVetSection />
        <SafetyProtocolsSection />
        <StaffVisitorSection onSubmitVisitorRecord={handleSubmitVisitorRecord} />
        <RegulationsSection />
        <GallerySection images={galleryImages} />
      </main>

      <Footer onOpenAdmin={() => setAdminOpen(true)} />

      <AdminDashboard
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        isFirebaseConfigured={isFirebaseConfigured}
        currentUser={currentUser}
        isAuthorizedStaff={isAuthorizedStaff}
        staffAuthProfile={staffAuthProfile}
        demoAuthenticated={demoAuthenticated}
        onDemoLogin={() => setDemoAuthenticated(true)}
        onFirebaseLogin={signInStaff}
        onFirebaseRegister={handleFirebaseRegister}
        onRefreshAuth={handleRefreshAuth}
        onLogout={handleLogout}
        wolfProfile={wolfProfile}
        onSaveWolfProfile={handleSaveWolfProfile}
        onUploadImage={handleUploadImage}
        dailyCareLogs={dailyCareLogs}
        onAddCareLog={handleAddCareLog}
        onDeleteCareLog={handleDeleteCareLog}
        medicalRecords={medicalRecords}
        onAddMedicalRecord={handleAddMedicalRecord}
        onDeleteMedicalRecord={handleDeleteMedicalRecord}
        enrichmentRecords={enrichmentRecords}
        onAddEnrichmentRecord={handleAddEnrichmentRecord}
        onDeleteEnrichmentRecord={handleDeleteEnrichmentRecord}
        staffMembers={staffMembers}
        onAddStaffMember={handleAddStaffMember}
        onToggleStaffStatus={handleToggleStaffStatus}
        onDeleteStaffMember={handleDeleteStaffMember}
        visitorRecords={visitorRecords}
        onDeleteVisitorRecord={handleDeleteVisitorRecord}
        onAddGalleryImage={handleAddGalleryImage}
      />
    </>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SanctuaryAppContent />} />
          <Route path="/admin" element={<SanctuaryAppContent startAdminOpen />} />
          <Route path="*" element={<SanctuaryAppContent />} />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}
