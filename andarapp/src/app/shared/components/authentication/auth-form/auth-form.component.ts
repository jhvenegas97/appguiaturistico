import { CommonModule } from '@angular/common';
import { Component, inject, input, OnInit, output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { IonInput, IonButton } from '@ionic/angular/standalone';

@Component({
  standalone: true,
  selector: 'app-auth-form',
  templateUrl: './auth-form.component.html',
  styleUrls: ['./auth-form.component.scss'],
  imports: [ReactiveFormsModule, CommonModule, IonInput, IonButton],
})
export class AuthFormComponent {
  private readonly formBuilder = inject(FormBuilder);

  actionButtonText = input<string>('Iniciar Sesión');
  isPasswordResetPage = input<boolean>(false);

  formSubmitted = output<any>();

  readonly authForm: FormGroup = this.formBuilder.group({
    email: ['', Validators.compose([Validators.required, Validators.email])],
    password: [
      '',
      Validators.compose([
        !this.isPasswordResetPage ? Validators.required : null,
        Validators.minLength(6),
      ]),
    ],
  });

  submitCredentials(authForm: FormGroup): void {
    if (!authForm.valid) {
      console.log('El formulario no es valido todaía, valor actual:', authForm.value);
    } else {
      const credentials = {
        email: authForm.value.email,
        password: authForm.value.password,
      };
      this.formSubmitted.emit(credentials);
    }
  }

  reset(){
    this.authForm.reset();
  }

}
