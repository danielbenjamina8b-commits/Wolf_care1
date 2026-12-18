import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { auth, db, isFirebaseConfigured, storage } from './config';

export const COLLECTIONS = {
  WOLF_PROFILE: 'wolf_profile',
  DAILY_CARE_LOGS: 'daily_care_logs',
  MEDICAL_RECORDS: 'medical_records',
  ENRICHMENT_RECORDS: 'enrichment_records',
  STAFF_MEMBERS: 'staff_members',
  VISITOR_RECORDS: 'visitor_records',
  GALLERY_IMAGES: 'gallery_images',
};

function requireFirebase(service, name) {
  if (!isFirebaseConfigured || !service) {
    throw new Error(
      `Firebase ${name} is not configured. Add VITE_FIREBASE_* keys to .env to enable live backend persistence.`
    );
  }
  return service;
}

export function subscribeAuth(callback) {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

export async function signInStaff(email, password) {
  const authInstance = requireFirebase(auth, 'Authentication');
  return signInWithEmailAndPassword(authInstance, email.trim(), password);
}

export async function registerStaff(email, password, profileDetails) {
  const authInstance = requireFirebase(auth, 'Authentication');
  const dbInstance = requireFirebase(db, 'Firestore');

  const credential = await createUserWithEmailAndPassword(
    authInstance,
    email.trim(),
    password
  );

  const staffName = (profileDetails.staffName || '').trim();
  if (staffName) {
    await updateProfile(credential.user, { displayName: staffName });
  }

  const staffPayload = {
    staffName,
    role: profileDetails.role || 'Trained Wildlife Caretaker',
    contactDetails: (profileDetails.contactDetails || '').trim(),
    email: email.trim(),
    authorizationStatus: 'Pending Verification',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  await setDoc(
    doc(dbInstance, COLLECTIONS.STAFF_MEMBERS, credential.user.uid),
    staffPayload
  );

  return { user: credential.user, staffRecord: { id: credential.user.uid, ...staffPayload } };
}

export async function checkStaffAuthorization(user) {
  if (!user || !isFirebaseConfigured) {
    return { isAuthorized: false, staffProfile: null };
  }

  try {
    const tokenResult = await user.getIdTokenResult();
    if (tokenResult?.claims?.staff === true || tokenResult?.claims?.admin === true) {
      return {
        isAuthorized: true,
        staffProfile: {
          id: user.uid,
          staffName: user.displayName || user.email,
          role: 'Authorized Staff',
          authorizationStatus: 'Authorized',
        },
      };
    }
  } catch {
    // Fall back to Firestore staff_members/{uid} check
  }

  if (!db) {
    return { isAuthorized: false, staffProfile: null };
  }

  try {
    const snap = await getDoc(doc(db, COLLECTIONS.STAFF_MEMBERS, user.uid));
    if (!snap.exists()) {
      return { isAuthorized: false, staffProfile: null };
    }
    const data = { id: snap.id, ...snap.data() };
    return {
      isAuthorized: data.authorizationStatus === 'Authorized',
      staffProfile: data,
    };
  } catch {
    return { isAuthorized: false, staffProfile: null };
  }
}

export async function signOutStaff() {
  if (!auth) return;
  return signOut(auth);
}

export async function fetchCollection(collectionName, sortField = 'createdAt') {
  const dbInstance = requireFirebase(db, 'Firestore');
  const colRef = collection(dbInstance, collectionName);
  let snapshot;
  try {
    snapshot = await getDocs(query(colRef, orderBy(sortField, 'desc')));
  } catch {
    snapshot = await getDocs(colRef);
  }
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function createRecord(collectionName, data) {
  const dbInstance = requireFirebase(db, 'Firestore');
  const colRef = collection(dbInstance, collectionName);
  const docRef = await addDoc(colRef, {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return { id: docRef.id, ...data };
}

export async function upsertDocument(collectionName, docId, data) {
  const dbInstance = requireFirebase(db, 'Firestore');
  const docRef = doc(dbInstance, collectionName, docId);
  await setDoc(
    docRef,
    {
      ...data,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
  return { id: docId, ...data };
}

export async function updateRecord(collectionName, docId, data) {
  const dbInstance = requireFirebase(db, 'Firestore');
  const docRef = doc(dbInstance, collectionName, docId);
  await updateDoc(docRef, {
    ...data,
    updatedAt: serverTimestamp(),
  });
  return { id: docId, ...data };
}

export async function removeRecord(collectionName, docId) {
  const dbInstance = requireFirebase(db, 'Firestore');
  const docRef = doc(dbInstance, collectionName, docId);
  await deleteDoc(docRef);
}

export async function uploadSanctuaryImage(file, folder = 'wolf_profiles') {
  const storageInstance = requireFirebase(storage, 'Storage');
  if (!file) throw new Error('No image file selected.');
  if (!file.type.startsWith('image/')) {
    throw new Error('Only image files (JPG, PNG, WebP) are permitted.');
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Image size must be under 5 MB.');
  }
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const fileRef = ref(storageInstance, `${folder}/${Date.now()}_${safeName}`);
  const uploadResult = await uploadBytes(fileRef, file, {
    contentType: file.type,
  });
  const url = await getDownloadURL(uploadResult.ref);
  return url;
}
