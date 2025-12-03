import { Injectable, inject } from '@angular/core';
import { addDoc, collection, collectionData, doc, docData, Firestore, getDoc, setDoc, updateDoc } from '@angular/fire/firestore';
import { catchError, filter, from, map, Observable, switchMap, tap } from 'rxjs';
import { AuthenticationService } from './authentication.service';
import { CustomerProfile } from '@core/models/CustomerProfile';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private readonly auth = inject(AuthenticationService);
  private readonly firestore = inject(Firestore);


  createCustomerProfile(customer: Partial<CustomerProfile>) {
    return this.auth.getUser().pipe(
      filter((user) => !!user),
      map((user) => user.uid),
      switchMap((uid) => {
        // Create a reference to the customer profile collection
        const customerCollection = collection(this.firestore, `users/${uid}/customerprofile`);

        // Generate a unique ID for the new profile
        const newProfileRef = doc(customerCollection);

        // Assign the generated ID to the profile data
        const newProfile = {
          ...customer,
          id: newProfileRef.id,
          createdAt: new Date()
        };

        // Save the profile using setDoc
        return from(setDoc(newProfileRef, newProfile)).pipe(
          map(() => newProfileRef.id) // return the ID
        );
      })
    );
  }

  getCustomerProfileById(id: string): Observable<CustomerProfile | null> {
    return this.auth.getUser().pipe(
      filter((user) => !!user),
      map((user) => user.uid),
      switchMap((uid) => {
        const docRef = doc(this.firestore, `users/${uid}/customerprofile/${id}`);
        return from(getDoc(docRef)).pipe(
          map((snapshot) => (snapshot.exists() ? (snapshot.data() as CustomerProfile) : null))
        );
      })
    );
  }
}
