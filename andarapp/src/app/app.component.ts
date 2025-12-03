import { Component } from '@angular/core';
import { Auth, onAuthStateChanged } from '@angular/fire/auth';
import { IonApp, IonLoading, IonRouterOutlet } from '@ionic/angular/standalone';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet, IonLoading],
})
export class AppComponent {
   authReady = false;

  constructor(private auth: Auth) {
    onAuthStateChanged(this.auth, () => {
      this.authReady = true;
    });
  }
}
