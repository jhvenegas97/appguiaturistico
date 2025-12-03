import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { ActivatedRoute } from '@angular/router';
import { PathService } from '@app/core/services/path.service';
import { PathItem } from '@app/core/models/PathItem';
import { PathSummaryComponent } from '../../components/path-summary/path-summary.component';
import { IonicModule } from '@ionic/angular';

export interface PathTransformed {
  id: string;
  createdAt: any; // or `Timestamp` if using Firestore timestamp type
  categories: string[];
  selectedItems: { [category: string]: SelectedItem[] };
}

export interface SelectedItem {
  category: string;
  id: number | string;
  name: string;
  email?: string;
  image?: string;
}

@Component({
  selector: 'app-path-detail',
  templateUrl: './path-detail.page.html',
  styleUrls: ['./path-detail.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, PathSummaryComponent]
})
export class PathDetailPage implements OnInit {
  private route = inject(ActivatedRoute);
  private pathService = inject(PathService);

  pathId!: string;
  pathData?: PathTransformed;
  isLoading = true;

  transformedData: {
    categories: { group: string; category: string }[];
    selectedItems: { [group: string]: { [category: string]: any[] } };
  } | null = null;


  constructor() { }

  ngOnInit() {
    this.pathId = this.route.snapshot.paramMap.get('id')!;
    this.loadPath();
  }

  loadPath() {
    this.isLoading = true;
    this.pathService.getPathById(this.pathId).subscribe({
      next: (data) => {
        if (data) {
          const transformed = this.transformPathData(data);
          this.transformedData = transformed;
          console.log('PathData:', data);
          console.log('Transformed PathData:', transformed);
        } else {
          console.warn('No Path found for ID:', this.pathId);
        }
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading path:', err);
        this.isLoading = false;
      }
    });
  }

  private transformPathData(data: any): {
    categories: { group: string; category: string }[];
    selectedItems: { [group: string]: { [category: string]: any[] } };
  } {
    const selected: { [group: string]: { [category: string]: any[] } } = {};
    const categories: { group: string; category: string }[] = [];

    const processGroup = (groupName: string, groupData: any) => {
      if (!groupData) return;

      Object.keys(groupData).forEach((categoryName) => {
        const items = groupData[categoryName].filter((i: any) => i.selected);
        if (items.length > 0) {
          if (!selected[groupName]) selected[groupName] = {};
          selected[groupName][categoryName] = items.map((item: any) => ({
            id: item.id,
            name: item.name,
            email: item.email || '',
            image: item.image || '',
          }));

          categories.push({ group: groupName, category: categoryName });
        }
      });
    };

    processGroup('transport', data.transport);
    processGroup('gastronomy', data.gastronomy);
    processGroup('other_services', data.other_services);

    return {
      categories,
      selectedItems: selected
    };
  }


}
