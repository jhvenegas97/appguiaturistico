import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { IonicModule } from '@ionic/angular';
import { PathTransportComponent } from '../../components/path-transport/path-transport.component';
import { PathGastronomyComponent } from '../../components/path-gastronomy/path-gastronomy.component';
import { PathOtherServicesComponent } from '../../components/path-other-services/path-other-services.component';
import { PathItem } from '@app/core/models/PathItem';
import { PathService } from '@app/core/services/path.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-upsert-path',
  templateUrl: './upsert-path.page.html',
  styleUrls: ['./upsert-path.page.scss'],
  imports: [CommonModule, IonicModule, PathTransportComponent, PathGastronomyComponent, PathOtherServicesComponent]
})
export class UpsertPathPage implements OnInit {

  pathData: PathItem = {
    transport: {},
    gastronomy: {},
    other_services: {}
  };

  loading = false;

  constructor(private pathService: PathService, private router: Router) { }

  ngOnInit() {
  }

  onGastronomyChange(data: any) {
    this.pathData.gastronomy = data;
  }

  onOtherServicesChange(data: any) {
    this.pathData.other_services = data;
  }

  onTransportChange(data: any) {
    this.pathData.transport = data;
  }

  createOrUpdatePath() {
    this.loading = true;
    console.log('Ruta creada o actualizada:', this.pathData);
    
    this.pathService.createPath(this.pathData)
    .subscribe({
      next: async (id) => {
        console.log('Path created successfully!');
        this.loading = false;
        await new Promise(r => setTimeout(r, 50));
        this.router.navigate(['/path-detail', id]);
      },
      error: (err) => {
        this.loading = false;
        console.error('Error creating path:', err);
      }
    });
  }

}
