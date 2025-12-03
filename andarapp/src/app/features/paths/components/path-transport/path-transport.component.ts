import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { TransportItem } from '@core/models/TransportItem';
import { IonCard,
  IonCardHeader,
  IonCardContent,
  IonChip,
  IonButton,
  IonAvatar,
  IonItem,
  IonLabel,
  IonList,
  IonIcon,
  IonSpinner } from '@ionic/angular/standalone';
import { PathService } from '@app/core/services/path.service';

@Component({
  standalone: true,
  selector: 'app-path-transport',
  templateUrl: './path-transport.component.html',
  styleUrls: ['./path-transport.component.scss'],
  imports: [CommonModule,  IonCard,
    IonCardHeader,
    IonCardContent,
    IonChip,
    IonButton,
    IonAvatar,
    IonItem,
    IonLabel,
    IonList,
    IonIcon, 
    IonSpinner,]
})
export class PathTransportComponent implements OnInit {

  @Output() selectionChange = new EventEmitter<Record<string, TransportItem[]>>();

  //categories = ['A Pie', 'Transporte Privado', 'Transporte Público'];
  categories: string[] = [];
  selectedCategory = 'A Pie';
  currentIndex = 0;

  touchStartX = 0;
  touchEndX = 0;
  swipeThreshold = 60; // píxeles mínimos para considerar swipe

  /* data: Record<string, TransportItem[]> = {
    'A Pie': [
      { id: 1, name: 'City Walking Tour', email: 'guide@walks.co', image: 'assets/images/man-walking.png' },
      { id: 2, name: 'Cultural Explorer', email: 'contact@explorer.co', image: 'assets/images/man-walking.png' }
    ],
    'Transporte Privado': [
      { id: 3, name: 'John Doe - Private Driver', email: 'john@driver.co', image: 'assets/images/taxi.png' },
      { id: 4, name: 'Luxury Van', email: 'info@luxvan.co', image: 'assets/images/taxi.png' },
      { id: 7, name: 'Luxury Van', email: 'info@luxvan.co', image: 'assets/images/taxi.png' }
    ],
    'Transporte Público': [
      { id: 5, name: 'Metro System', email: 'metro@city.gov', image: 'assets/images/front-of-bus.png' },
      { id: 6, name: 'City Bus', email: 'bus@city.gov', image: 'assets/images/front-of-bus.png' },
      { id: 8, name: 'City Bus', email: 'bus@city.gov', image: 'assets/images/front-of-bus.png' },
      { id: 9, name: 'City Bus', email: 'bus@city.gov', image: 'assets/images/front-of-bus.png' },
      { id: 10, name: 'City Bus', email: 'bus@city.gov', image: 'assets/images/front-of-bus.png' }
    ]
  }; */

  data: Record<string, TransportItem[]> = {};

  selectedItems: Record<string, TransportItem[]> = {};

  isLoading = true;

  constructor(private pathService: PathService) { }

  ngOnInit() {
    this.loadTransportData();
  }

  private loadTransportData() {
    this.pathService.getAllTransportData().subscribe({
      next: (transportDocs) => {
        if (transportDocs.length > 0) {
          const transport = transportDocs[0];

          this.categories = transport.categories || [];
          this.selectedCategory = this.categories[0] || '';

          this.data = this.categories.reduce((acc, category) => {
            acc[category] = transport.items.filter(item => item.category === category);
            return acc;
          }, {} as Record<string, TransportItem[]>);
          this.isLoading = false;
        }
      },
      error: (err) => {
        console.error('Error loading transport data:', err);
        this.isLoading = false;
      }
    });
  }

  get currentItems(): TransportItem[] {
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

  toggleSelect(item: TransportItem) {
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

  removeSelected(item: TransportItem) {
    item.selected = false;

    // Eliminar el item de todas las categorías donde pueda estar
    for (const cat of Object.keys(this.selectedItems)) {
      this.selectedItems[cat] = this.selectedItems[cat].filter(x => x.id !== item.id);
    }

    this.selectionChange.emit(this.selectedItems);
  }

  getSelectedItems(cat: string): TransportItem[] {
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
