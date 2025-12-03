import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { initializeAuth, indexedDBLocalPersistence } from 'firebase/auth';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { getDatabase, provideDatabase } from '@angular/fire/database';
import { getMessaging, provideMessaging } from '@angular/fire/messaging';
import { Capacitor } from '@capacitor/core';
import { getApp } from 'firebase/app';
import { addIcons } from 'ionicons';
import { chevronBackOutline, chevronForwardOutline, logOutOutline } from 'ionicons/icons';

addIcons({ chevronBackOutline, chevronForwardOutline, logOutOutline });

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)), provideFirebaseApp(() => initializeApp({ projectId: "quiz-72f7e", appId: "1:1009361275865:web:538faf62b2a6b653d967c8", databaseURL: "https://quiz-72f7e-default-rtdb.firebaseio.com", storageBucket: "quiz-72f7e.firebasestorage.app", apiKey: "AIzaSyCQfMNbKwYKR4NWYjHjqKF-tNIIfBLYjPE", authDomain: "quiz-72f7e.firebaseapp.com", messagingSenderId: "1009361275865"/*, projectNumber: "1009361275865", version: "2"*/ })), provideFirestore(() => getFirestore()), provideDatabase(() => getDatabase()), provideMessaging(() => getMessaging()),
    provideAuth(() => {
      if (Capacitor.isNativePlatform()) {
        return initializeAuth(getApp(), {
          persistence: indexedDBLocalPersistence,
        });
      } else {
        return getAuth();
      }
    }),
    provideFirestore(() => getFirestore()),
  ],
});
