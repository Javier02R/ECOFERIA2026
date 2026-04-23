// =====================================================
// 🔥 CONFIGURACIÓN DE FIREBASE
// Reemplaza estos valores con los de tu proyecto en:
// Firebase Console → Tu Proyecto → Project Settings → Web App
// =====================================================

const firebaseConfig = {
  apiKey: "TU_API_KEY_AQUI",
  authDomain: "TU_PROJECT_ID.firebaseapp.com",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_PROJECT_ID.appspot.com",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID"
};

// IMPORTANTE: En Firestore, crea una colección llamada "voluntarios"
// y activa las reglas de escritura pública temporalmente para pruebas:
//
// rules_version = '2';
// service cloud.firestore {
//   match /databases/{database}/documents {
//     match /voluntarios/{doc} {
//       allow read: if false;   // Solo admin puede leer
//       allow write: if true;   // Cualquiera puede registrarse
//     }
//   }
// }