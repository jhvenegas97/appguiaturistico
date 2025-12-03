import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CustomerProfile } from '@core/models/CustomerProfile';
import { IonicModule } from '@ionic/angular';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCardContent, IonCardTitle, IonCardHeader, IonCard
 } from '@ionic/angular/standalone';

@Component({
  standalone: true,
  selector: 'app-customer-full-details',
  templateUrl: './customer-full-details.component.html',
  styleUrls: ['./customer-full-details.component.scss'],
  imports: [CommonModule, RouterModule, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent]
})
export class CustomerFullDetailsComponent implements OnInit {

  @Input() profile!: CustomerProfile;

  travelOptions = ['Solo', 'Pareja', 'Familia', 'Grupo'];
  budgetOptions = ['Bajo', 'Medio', 'Alto'];
  interestsOptions = ['Naturaleza', 'Compras', 'Vida nocturna', 'Historia', 'Arte', 'Deportes'];
  paceOptions = [
    { value: 'tranquilo', label: 'Tranquilo (pocas actividades)' },
    { value: 'moderado', label: 'Moderado' },
    { value: 'activo', label: 'Activo (muchas actividades)' }
  ];

  constructor() { }

  ngOnInit() { }

}
