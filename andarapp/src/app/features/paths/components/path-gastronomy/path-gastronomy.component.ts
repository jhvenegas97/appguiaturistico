import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { GastronomyItem } from '@core/models/GastronomyItem';
import { IonIcon, IonCard,
  IonCardHeader,
  IonCardContent,
  IonChip,
  IonButton,
  IonSpinner,
  IonList,
  IonItem,
  IonAvatar,
  IonLabel } from '@ionic/angular/standalone';
import { PathService } from '@app/core/services/path.service';

@Component({
  standalone: true,
  selector: 'app-path-gastronomy',
  templateUrl: './path-gastronomy.component.html',
  styleUrls: ['./path-gastronomy.component.scss'],
  imports: [CommonModule, IonCard,
    IonCardHeader,
    IonCardContent,
    IonChip,
    IonButton,
    IonIcon,
    IonSpinner,
    IonList,
    IonItem,
    IonAvatar,
    IonLabel
   ]
})
export class PathGastronomyComponent implements OnInit {

  @Output() selectionChange = new EventEmitter<Record<string, GastronomyItem[]>>();

  //categories = ['Restaurantes y Cafeterías', 'Clases de Cocina y Talleres', 'Visitas a Mercados y Ferias', 'Degustaciones'];
  categories: string[] = [];
  selectedCategory = 'Restaurantes y Cafeterías';
  currentIndex = 0;

  touchStartX = 0;
  touchEndX = 0;
  swipeThreshold = 60; // píxeles mínimos para considerar swipe

/*data: Record<string, GastronomyItem[]> = {
  'Restaurantes y Cafeterías': [
    { id: 1, name: 'La Bella Italia', email: 'contacto@labellaitalia.com', image: 'assets/images/restaurante.png' },
    { id: 2, name: 'Café Central', email: 'info@cafecentral.com', image: 'assets/images/cafeteria.png' },
    { id: 11, name: 'Sushi Express', email: 'sushi@sushiexpress.com', image: 'assets/images/restaurante.png' }
  ],
  'Clases de Cocina y Talleres': [
    { id: 3, name: 'Taller de Pasta', email: 'pasta@cookingschool.com', image: 'assets/images/restaurante.png' },
    { id: 4, name: 'Curso de Repostería', email: 'reposteria@cookingschool.com', image: 'assets/images/cafeteria.png' },
    { id: 7, name: 'Clases de Cocina Vegana', email: 'vegan@cookingschool.com', image: 'assets/images/restaurante.png' }
  ],
  'Visitas a Mercados y Ferias': [
    { id: 5, name: 'Mercado Central', email: 'info@mercadocentral.com', image: 'assets/images/cafeteria.png' },
    { id: 6, name: 'Feria Orgánica', email: 'contacto@feriaorganica.com', image: 'assets/images/restaurante.png' },
    { id: 8, name: 'Mercado de Productos Locales', email: 'local@mercadolocal.com', image: 'assets/images/cafeteria.png' },
    { id: 9, name: 'Feria Gastronómica', email: 'gastronomia@feriagastronomica.com', image: 'assets/images/restaurante.png' },
    { id: 10, name: 'Mercado Nocturno', email: 'nocturno@mercadonocturno.com', image: 'assets/images/cafeteria.png' }
  ]
};*/
  data: Record<string, GastronomyItem[]> = {};

  selectedItems: Record<string, GastronomyItem[]> = {};

  isLoading = true;

  constructor(private pathService: PathService) { }

  ngOnInit() {
    this.loadGastronomyData();
  }

  private loadGastronomyData() {
    this.isLoading = true;
      this.pathService.getAllGastronomyData().subscribe({
        next: (gastronomyDocs) => {
          if (gastronomyDocs.length > 0) {
            const gastronomy = gastronomyDocs[0];
  
            this.categories = gastronomy.categories || [];
            this.selectedCategory = this.categories[0] || '';
  
            this.data = this.categories.reduce((acc, category) => {
              acc[category] = gastronomy.items.filter(item => item.category === category);
              return acc;
            }, {} as Record<string, GastronomyItem[]>);
            this.isLoading = false;
          }
        },
        error: (err) => {
          console.error('Error loading gastronomy data:', err);
          this.isLoading = false;
        }
      });
    }

  get currentItems(): GastronomyItem[] {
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

  toggleSelect(item: GastronomyItem) {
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

  removeSelected(item: GastronomyItem) {
    item.selected = false;

    // Eliminar el item de todas las categorías donde pueda estar
    for (const cat of Object.keys(this.selectedItems)) {
      this.selectedItems[cat] = this.selectedItems[cat].filter(x => x.id !== item.id);
    }

    this.selectionChange.emit(this.selectedItems);
  }

  getSelectedItems(cat: string): GastronomyItem[] {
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
