import { Injectable, inject } from '@angular/core';
import { addDoc, collection, collectionData, doc, docData, Firestore, getDoc, getDocs, setDoc, updateDoc } from '@angular/fire/firestore';
import { catchError, filter, from, map, Observable, switchMap, tap } from 'rxjs';
import { AuthenticationService } from './authentication.service';
import { PathItem } from '../models/PathItem';
import { TransportData } from '../models/TransportData';
import { GastronomyData } from '../models/GastronomyData';
import { OtherServicesData } from '../models/OtherServicesData';

@Injectable({
  providedIn: 'root'
})
export class PathService {
  private readonly auth = inject(AuthenticationService);
  private readonly firestore = inject(Firestore);


  createPath(path: Partial<PathItem>) {
    return this.auth.getUser().pipe(
      filter((user) => !!user),
      map((user) => user.uid),
      switchMap((uid) => {
        // Create a reference to the path collection
        const pathCollection = collection(this.firestore, `users/${uid}/paths`);

        // Generate a unique ID for the new path
        const newPathRef = doc(pathCollection);

        // Assign the generated ID to the path data
        const newPath = {
          ...path,
          id: newPathRef.id,
          createdAt: new Date()
        };

        // Save the path using setDoc
        return from(setDoc(newPathRef, newPath)).pipe(map(() => newPathRef.id));
      })
    );
  }

  getPathById(id: string): Observable<PathItem | null> {
    return this.auth.getUser().pipe(
      filter((user) => !!user),
      map((user) => user.uid),
      switchMap((uid) => {
        const docRef = doc(this.firestore, `users/${uid}/paths/${id}`);
        return from(getDoc(docRef)).pipe(
          map((snap) => (snap.exists() ? (snap.data() as PathItem) : null))
        );
      })
    );
  }

  getAllTransportDataOld() {
    const colRef = collection(this.firestore, 'transport');
    return from(getDocs(colRef)).pipe(
      map((snapshot) => {
        return snapshot.docs.map((doc) => {
          const data = doc.data() as TransportData;
          return { id: doc.id, ...data };
        });
      })
    );
  }

  getAllTransportData(): Observable<TransportData[]> {
    const colRef = collection(this.firestore, 'transport');
    
    return from(getDocs(colRef)).pipe(
      map((snapshot) => {
        return snapshot.docs.map((doc) => {
          const data = doc.data() as TransportData;
          return { id: doc.id, ...data };
        });
      })
    );
  }

  getAllGastronomyData() {
    const colRef = collection(this.firestore, 'gastronomy');
    return from(getDocs(colRef)).pipe(
      map((snapshot) => {
        return snapshot.docs.map((doc) => {
          const data = doc.data() as GastronomyData;
          return { id: doc.id, ...data };
        });
      })
    );
  }

  getAllOtherServicesData() {
    const colRef = collection(this.firestore, 'otherservices');
    return from(getDocs(colRef)).pipe(
      map((snapshot) => {
        return snapshot.docs.map((doc) => {
          const data = doc.data() as OtherServicesData;
          return { id: doc.id, ...data };
        });
      })
    );
  }
}
