import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonTextarea } from '@ionic/angular/standalone';

@Component({
  standalone: true,
  selector: 'app-special-needs-form',
  templateUrl: './special-needs-form.component.html',
  styleUrls: ['./special-needs-form.component.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonCard,
    IonCardTitle,
    IonCardHeader,
    IonCardContent,
    IonTextarea
  ]
})
export class SpecialNeedsFormComponent implements OnInit {

  @Output() formChange = new EventEmitter<{ specialNeeds?: string }>();

  specialNeedsControl = new FormControl<string>('');

  constructor() {}

  ngOnInit() {
    // Emitir cambios automáticamente al cambiar el valor
    this.specialNeedsControl.valueChanges.subscribe(value => {
      this.formChange.emit({ specialNeeds: value ?? '' });
    });
  }

  reset() {
    this.specialNeedsControl.reset();
  }
}
