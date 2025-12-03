import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthenticationService } from '@app/core/services/authentication.service';
import { UserCredentials } from '@app/core/models/UserCredentials';
import { tap } from 'rxjs';
import {
  IonBackButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  ToastController,
  ViewWillEnter,
} from '@ionic/angular/standalone';
import { AuthFormComponent } from '@app/shared/components/authentication/auth-form/auth-form.component';
import { AuthErrorCode, AuthErrorMessages } from '@app/core/models/AuthErrorCodeEnum';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.page.html',
  styleUrls: ['./auth.page.scss'],
  standalone: true,
  imports: [
    IonBackButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    AuthFormComponent,
    RouterLink
  ]
})

export class AuthPage implements OnInit, ViewWillEnter {
  /**
   * We're injecting the router to get the current URL
   */
  private readonly router = inject(Router);
  private readonly auth = inject(AuthenticationService);
  private readonly toast = inject(ToastController);

  @ViewChild(AuthFormComponent) authForm!: AuthFormComponent;

  constructor() { }

  ngOnInit() {
  }

  /**
   * From the current URL, we're getting the last part
   * of the URL to determine the current page.
   */
  readonly currentPage = this.router.url.split('/')[
    this.router.url.split('/').length - 1
  ] as 'login' | 'signup' | 'reset';

  /**
    * This object holds the configuration for the authentication page.
    * It has the page title and action button text for each page.
    * That way we don't need switch case or if/else to determine this values
    */
  readonly AUTH_PAGE_CONFIG = {
    login: {
      pageTitle: 'Iniciar Sesión',
      actionButtonText: 'Iniciar Sesión',
    },
    signup: {
      pageTitle: 'Crear tu cuenta',
      actionButtonText: 'Crear Cuenta',
    },
    reset: {
      pageTitle: 'Restablecer contraseña',
      actionButtonText: 'Restablecer contraseña',
    },
  };

  /**
   * Here we assign the page title and button text based
   * on our configuration object.
   */
  readonly pageTitle = this.AUTH_PAGE_CONFIG[this.currentPage].pageTitle;
  readonly actionButtonText =
    this.AUTH_PAGE_CONFIG[this.currentPage].actionButtonText;

  /**
  * This method gets the form value from the authentication component,
  * then it calls the respective method.
  */
  handleUserCredentials(userCredentials: UserCredentials) {
    switch (this.currentPage) {
      case 'login':
        this.login(userCredentials);
        break;
      case 'signup':
        this.signup(userCredentials);
        break;
      case 'reset':
        this.resetPassword(userCredentials);
        break;
    }
  }

  // This will hold the logic for the login function.
  login({ email, password }: UserCredentials) {
    this.auth
      .login(email, password)
      .pipe(tap(() => this.router.navigateByUrl('')))
      .subscribe(
        {
          error: (err) => {
            this.presentError(err?.code || 'Error al iniciar sesión');
          }
        }
      );
  }

  // This will hold the logic for the signup function.
  signup({ email, password }: UserCredentials) {
    this.auth
      .signup(email, password)
      .pipe(tap(() => this.router.navigateByUrl('')))
      .subscribe(
        {
          error: (err) => {
            this.presentError(err?.code || 'Error al crear la cuenta');
          }
        }
      );
  }

  // This will hold the logic for the resetPassword function.
  resetPassword({ email }: UserCredentials) {
    this.auth
      .resetPassword(email)
      .pipe(tap(() => this.router.navigateByUrl('auth/login')))
      .subscribe(
        {
          error: (err) => {
            this.presentError(err?.code || 'Error al restablecer');
          }
        }
      );
  }

  ionViewWillEnter() {
    this.authForm.reset();
  }

  async presentError(message: string) {
    const messageToUser = this.getAuthErrorMessage(message);
    const toast = await this.toast.create({
      message: messageToUser,
      duration: 2500,
      color: 'danger',
      position: 'bottom',
      icon: 'alert-circle-outline'
    });
    await toast.present();
  }

  getAuthErrorMessage(code: string): string {
    return AuthErrorMessages[code as AuthErrorCode] || "Ocurrió un error inesperado.";
  }

}
