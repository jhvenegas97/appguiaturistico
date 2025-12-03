import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { CustomerFullDetailsComponent } from '../../components/customer-full-details/customer-full-details.component';
import { IonicModule } from '@ionic/angular';
import { CustomerProfile } from '@app/core/models/CustomerProfile';
import { ActivatedRoute } from '@angular/router';
import { CustomerService } from '@app/core/services/customer.service';

@Component({
  selector: 'app-customer-profile-detail',
  templateUrl: './customer-profile-detail.page.html',
  styleUrls: ['./customer-profile-detail.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, CustomerFullDetailsComponent]
})
export class CustomerProfileDetailPage implements OnInit {
  private route = inject(ActivatedRoute);
  private customerService = inject(CustomerService);

  profileId!: string;
  profileData?: CustomerProfile;

  constructor() { }

  ngOnInit() {
    this.profileId = this.route.snapshot.paramMap.get('id')!;
    this.loadProfile();
  }

  loadProfile() {
    this.customerService.getCustomerProfileById(this.profileId).subscribe({
      next: (profile) => {
        if (profile) {
          this.profileData = profile;
          console.log('Profile loaded:', profile);
        } else {
          console.warn(' No profile found for ID:', this.profileId);
        }
      },
      error: (err) => console.error('Error loading profile:', err)
    });
  }

}
