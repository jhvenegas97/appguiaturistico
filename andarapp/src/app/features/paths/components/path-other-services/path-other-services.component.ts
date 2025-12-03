import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { OtherServicesItem } from '@core/models/OtherServicesItem';
import { IonCard,
  IonCardHeader,
  IonCardContent,
  IonChip,
  IonSpinner,
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonAvatar,
  IonLabel } from '@ionic/angular/standalone';
import { PathService } from '@app/core/services/path.service';

@Component({
  standalone: true,
  selector: 'app-path-other-services',
  templateUrl: './path-other-services.component.html',
  styleUrls: ['./path-other-services.component.scss'],
  imports: [CommonModule, IonCard,
    IonCardHeader,
    IonCardContent,
    IonChip,
    IonSpinner,
    IonButton,
    IonIcon,
    IonList,
    IonItem,
    IonAvatar,
    IonLabel]
})
export class PathOtherServicesComponent implements OnInit {

  @Output() selectionChange = new EventEmitter<Record<string, OtherServicesItem[]>>();

  //categories = ['Guías Locales Especializados', 'Entradas Anticipadas y Reservas', 'Seguro de Viaje', 'Actividades Complementarias'];
  categories: string[] = [];
  selectedCategory = 'Guías Locales Especializados';
  currentIndex = 0;

  touchStartX = 0;
  touchEndX = 0;
  swipeThreshold = 60; // píxeles mínimos para considerar swipe

  /*data: Record<string, OtherServicesItem[]> = {
    'Guías Locales Especializados': [
      { id: 1, name: 'María López - Guía Cultural', email: 'maria@localguide.com', image: 'assets/images/guia-turistico.png' },
      { id: 2, name: 'Carlos Pérez - Guía Gastronómico', email: 'carlos@localguide.com', image: 'assets/images/guia-turistico.png' }
    ],
    'Entradas Anticipadas y Reservas': [
      { id: 3, name: 'Museo de Historia', email: 'reservas@historia.com', image: 'assets/images/boleto.png' },
      { id: 4, name: 'Parque Temático', email: 'entradas@parquetema.com', image: 'assets/images/boleto.png' },
      { id: 5, name: 'Teatro Principal', email: 'boletos@teatro.com', image: 'assets/images/boleto.png' }
    ],
    'Seguro de Viaje': [
      { id: 6, name: 'TravelSafe', email: 'info@travelsafe.com', image: 'assets/images/boleto.png' },
      { id: 7, name: 'Global Protect', email: 'contact@globalprotect.com', image: 'assets/images/boleto.png' }
    ],
    'Actividades Complementarias': [
      { id: 8, name: 'Clase de Cocina Local', email: 'cocina@actividades.com', image: 'assets/images/guia-turistico.png' },
      { id: 9, name: 'Tour Fotográfico', email: 'foto@actividades.com', image: 'assets/images/boleto.png' },
      { id: 10, name: 'Excursión en Bicicleta', email: 'bike@actividades.com', image: 'assets/images/guia-turistico.png' }
    ]
  };*/

  data: Record<string, OtherServicesItem[]> = {};

  selectedItems: Record<string, OtherServicesItem[]> = {};

  isLoading = true;

  constructor(private pathService: PathService) { }

  ngOnInit() {
    this.loadOtherServicesData();
  }

  private loadOtherServicesData() {
    this.isLoading = true;
      this.pathService.getAllOtherServicesData().subscribe({
        next: (otherServicesDocs) => {
          if (otherServicesDocs.length > 0) {
            const otherServices = otherServicesDocs[0];
  
            this.categories = otherServices.categories || [];
            this.selectedCategory = this.categories[0] || '';
  
            this.data = this.categories.reduce((acc, category) => {
              acc[category] = otherServices.items.filter(item => item.category === category);
              return acc;
            }, {} as Record<string, OtherServicesItem[]>);
            this.isLoading = false;
          }
        },
        error: (err) => {
          console.error('Error loading other services data:', err);
          this.isLoading = false;
        }
      });
    }

  get currentItems(): OtherServicesItem[] {
    return this.data[this.selectedCategory] || [];
  }

  selectCategory(cat: string) {
    this.selectedCategory = cat;
    this.currentIndex = 0;
  }

  next() {
    if (this.currentIndex < this.currentItems.length - 1) this.currentIndex++;
  }

  prev() {
    if (this.currentIndex > 0) this.currentIndex--;
  }

  goToIndex(index: number) {
    this.currentIndex = index;
  }

  toggleSelect(item: OtherServicesItem) {
    item.selected = !item.selected;

    const cat = this.selectedCategory;

    if (!this.selectedItems[cat]) {
      this.selectedItems[cat] = [];
    }

    if (item.selected) {
      this.selectedItems[cat].push(item);
    } else {
      this.selectedItems[cat] = this.selectedItems[cat].filter(x => x.id !== item.id);
    }

    this.selectionChange.emit(this.selectedItems);
  }

  removeSelected(item: OtherServicesItem) {
    item.selected = false;

    // Eliminar el item de todas las categorías donde pueda estar
    for (const cat of Object.keys(this.selectedItems)) {
      this.selectedItems[cat] = this.selectedItems[cat].filter(x => x.id !== item.id);
    }

    this.selectionChange.emit(this.selectedItems);
  }

  getSelectedItems(cat: string): OtherServicesItem[] {
    return this.selectedItems[cat] || [];
  }

  // --- GESTOS TÁCTILES ---
  onTouchStart(event: TouchEvent) {
    this.touchStartX = event.changedTouches[0].screenX;
  }

  onTouchEnd(event: TouchEvent) {
    this.touchEndX = event.changedTouches[0].screenX;
    this.handleSwipe();
  }

  handleSwipe() {
    const diff = this.touchEndX - this.touchStartX;
    if (Math.abs(diff) > this.swipeThreshold) {
      if (diff > 0) {
        this.prev(); // swipe right → anterior
      } else {
        this.next(); // swipe left → siguiente
      }
    }
  }

  getSlideTransform(): string {
    return `translateX(-${this.currentIndex * 100}%)`;
  }
}
