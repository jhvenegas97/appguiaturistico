import { Component, NgZone, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { TravelerProfileFormComponent } from '../../components/traveler-profile-form/traveler-profile-form.component';
import { InterestsRhythmFormComponent } from '../../components/interests-rhythm-form/interests-rhythm-form.component';
import { SpecialNeedsFormComponent } from '../../components/special-needs-form/special-needs-form.component';
import { CustomerProfile } from '@core/models/CustomerProfile';
import { CustomerService } from '@app/core/services/customer.service';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonButton,
  IonLoading,
  ViewWillEnter,
  IonIcon
} from '@ionic/angular/standalone';
import { AuthenticationService } from '@app/core/services/authentication.service';

@Component({
  standalone: true,
  selector: 'app-upsert-customer-profile',
  templateUrl: './upsert-customer-profile.page.html',
  styleUrls: ['./upsert-customer-profile.page.scss'],
  imports: [CommonModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonTitle,
    IonContent,
    IonButton,
    IonIcon,
    IonLoading,
    TravelerProfileFormComponent, InterestsRhythmFormComponent, SpecialNeedsFormComponent]
})
export class UpsertCustomerProfilePage implements OnInit, ViewWillEnter {
  customerProfileData: any = null;
  interests: any = null;
  specialNeeds: any = null;
  travelPace: any = null;
  whoTravels: any = null;
  loading = false;

  customerProfile: CustomerProfile = {
    whoTravels: '',
    ages: '',
    budget: '',
    specialNeeds: '',
    interests: [],
    travelPace: ''
  };

  @ViewChild(TravelerProfileFormComponent) travelerForm!: TravelerProfileFormComponent;
  @ViewChild(InterestsRhythmFormComponent) interestsForm!: InterestsRhythmFormComponent;
  @ViewChild(SpecialNeedsFormComponent) needsForm!: SpecialNeedsFormComponent;

  constructor(private customerService: CustomerService, private auth: AuthenticationService,
    private router: Router, private ngZone: NgZone) { }

  ngOnInit() {
  }

  // Handle data emitted by children
  onTravelerProfileChange(data: Partial<CustomerProfile>) {
    this.customerProfile = { ...this.customerProfile, ...data };
  }

  onInterestsRhythmChange(data: Partial<CustomerProfile>) {
    this.customerProfile = { ...this.customerProfile, ...data };
  }

  onSpecialNeedsChange(data: Partial<CustomerProfile>) {
    this.customerProfile = { ...this.customerProfile, ...data };
  }

  resetForms() {
    this.travelerForm?.reset();
    this.interestsForm?.reset();
    this.needsForm?.reset();
  }

  ionViewWillEnter() {
    this.resetForms();
  }

  summarizeProfile() {
    //TODO: Validate required fields to avoid null customer profiles
    this.loading = true;
    console.log('Full Customer Profile:', this.customerProfile);
    // Here you can navigate or pass the data to another component

    this.customerService.createCustomerProfile(this.customerProfile)
      .subscribe({
        next: async (id) => {
          console.log('Customer profile created successfully!');
          this.loading = false;
          await new Promise(r => setTimeout(r, 50));
          this.router.navigate(['/customer-profile-detail', id]);
        },
        error: (err) => {
          this.loading = false;
          console.error('Error creating customer profile:', err);
        }
      });
  }

  async logout() {
    await this.auth.logout();

    this.ngZone.run(() => {
      this.router.navigateByUrl('/auth/login');
    });
  }

}
