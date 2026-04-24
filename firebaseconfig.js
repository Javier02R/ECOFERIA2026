// =====================================================
// 🔥 CONFIGURACIÓN DE FIREBASE
// Reemplaza estos valores con los de tu proyecto en:
// Firebase Console → Tu Proyecto → Project Settings → Web App
// =====================================================

const firebaseConfig = {
    apiKey: "AIzaSyCrrm66hjskdUoJKWgBy0C8zlyqRLVK4AU",
    authDomain: "voluntariado-ecoferia2026.firebaseapp.com",
    projectId: "voluntariado-ecoferia2026",
    storageBucket: "voluntariado-ecoferia2026.firebasestorage.app",
    messagingSenderId: "967717337999",
    appId: "1:967717337999:web:6d2b6126979ac8be7b69fa"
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