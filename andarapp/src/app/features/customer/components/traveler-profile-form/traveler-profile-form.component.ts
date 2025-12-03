import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  IonCard,
  IonCardHeader,
  IonCardContent,
  IonCardTitle,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonInput
} from '@ionic/angular/standalone';

@Component({
  standalone: true,
  selector: 'app-traveler-profile-form',
  templateUrl: './traveler-profile-form.component.html',
  styleUrls: ['./traveler-profile-form.component.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonCard,
    IonCardHeader,
    IonCardContent,
    IonCardTitle,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption,
    IonInput
  ]
})
export class TravelerProfileFormComponent implements OnInit {

  @Output() formChange = new EventEmitter<{
    whoTravels?: string;
    ages?: string;
    budget?: string;
  }>();

  form = new FormGroup({
    whoTravels: new FormControl<string>(''),
    ages: new FormControl<string>(''),
    budget: new FormControl<string>(''),
  });

  constructor() { }

  ngOnInit() {
    // Emitir automáticamente cuando algo cambie
    this.form.valueChanges.subscribe(value => {
      this.formChange.emit({
        whoTravels: value.whoTravels ?? '',
        ages: value.ages ?? '',
        budget: value.budget ?? ''
      });
    });
  }

  reset() {
    this.form.reset();
  }
}
