import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonItem, IonLabel, IonSelect, IonSelectOption } from '@ionic/angular/standalone';

@Component({
  standalone: true,
  selector: 'app-interests-rhythm-form',
  templateUrl: './interests-rhythm-form.component.html',
  styleUrls: ['./interests-rhythm-form.component.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption
  ]
})
export class InterestsRhythmFormComponent implements OnInit {

  @Output() formChange = new EventEmitter<{ interests?: string[]; travelPace?: string }>();

  form = new FormGroup({
    interests: new FormControl<string[]>([]),
    travelPace: new FormControl<string>(''),
  });

  constructor() {}

  ngOnInit() {
    // Emitir cambios automáticos
    this.form.valueChanges.subscribe(value => {
      this.formChange.emit({
        interests: value.interests ?? [],
        travelPace: value.travelPace ?? ''
      });
    });
  }
  
  reset() {
    this.form.reset();
  }
}
