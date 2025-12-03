import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { IonCard, IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent } from '@ionic/angular/standalone';

@Component({
  standalone: true,
  selector: 'app-path-summary',
  templateUrl: './path-summary.component.html',
  styleUrls: ['./path-summary.component.scss'],
  imports: [CommonModule, IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,]
})
export class PathSummaryComponent implements OnInit {
  @Input() categories: { group: string; category: string }[] = [];
  @Input() selectedItems: { [group: string]: { [category: string]: any[] } } = {};

  constructor() { }

  ngOnInit() {
    console.log('Categories:', this.categories);
    console.log('Selected Items:', this.selectedItems);
  }

  getGroups(): string[] {
    return Object.keys(this.selectedItems || {});
  }

  getCategoriesForGroup(group: string): string[] {
    return Object.keys(this.selectedItems[group] || {});
  }

  getTotalSelected(): number {
    return Object.values(this.selectedItems)
      .flatMap(group => Object.values(group))
      .flat()
      .length;
  }

  translateCategory(category: string): string {
    const translations: Record<string, string> = {
      transport: 'Transporte',
      gastronomy: 'Gastronomía',
      other_services: 'Otros Servicios'
    };

    return translations[category] || category;
  }

}
