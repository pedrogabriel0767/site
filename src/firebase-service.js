import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.4/firebase-app.js';
import { getAuth, browserLocalPersistence, browserSessionPersistence, setPersistence, signInWithEmailAndPassword, sendPasswordResetEmail, signOut, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.4/firebase-auth.js';
import { getFirestore, collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js';
import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from 'https://www.gstatic.com/firebasejs/10.12.4/firebase-storage.js';
import { firebaseConfig, isFirebaseConfigured } from './firebase-config.js';

export function createFirebaseService() {
  if (!isFirebaseConfigured) return null;
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  const storage = getStorage(app);
  return {
    auth,
    db,
    storage,
    signIn: async (email, password, remember) => {
      await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
      return signInWithEmailAndPassword(auth, email, password);
    },
    resetPassword: (email) => sendPasswordResetEmail(auth, email),
    logout: () => signOut(auth),
    onAuth: (callback) => onAuthStateChanged(auth, callback),
    watchEntries: (callback) => onSnapshot(collection(db, 'entries'), (snap) => callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })))),
    saveEntry: (entry) => entry.id ? updateDoc(doc(db, 'entries', entry.id), { ...entry, updatedAt: serverTimestamp() }) : addDoc(collection(db, 'entries'), { ...entry, createdAt: serverTimestamp(), updatedAt: serverTimestamp() }),
    deleteEntry: (id) => deleteDoc(doc(db, 'entries', id)),
    uploadAttachment: async (file) => {
      const path = `attachments/${Date.now()}-${file.name}`;
      const storageRef = ref(storage, path);
      await uploadBytes(storageRef, file);
      return { name: file.name, type: file.type, path, url: await getDownloadURL(storageRef) };
    },
    deleteAttachment: (path) => deleteObject(ref(storage, path))
  };
}
