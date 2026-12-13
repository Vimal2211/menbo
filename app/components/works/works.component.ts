import { Component } from '@angular/core';
import { ModalService } from '../../services/modal.service';
import { WORKS_DATA } from './works-data';

export type WorkCategory = 'Website' | 'Mobile Apps';

export interface WorkItem {
  id: string;
  title: string;
  projectCategory: WorkCategory;
  category: string;
  description: string;
  result: string;
  tags: string[];
  accent: string;
  image?: string;
  projectLink?: string;
  challenge: string;
  approach: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
}

@Component({
  selector: 'app-works',
  templateUrl: './works.component.html',
  styleUrls: ['./works.component.css']
})
export class WorksComponent {
  selectedCategory: WorkCategory = 'Website';
  showAllWorks = false;
  works: WorkItem[] = WORKS_DATA;

  categories: WorkCategory[] = ['Website', 'Mobile Apps'];

  constructor(private modalService: ModalService) { }

  get filteredWorks(): WorkItem[] {
    return this.works.filter(work => work.projectCategory === this.selectedCategory);
  }

  get displayedWorks(): WorkItem[] {
    return this.showAllWorks ? this.filteredWorks : this.filteredWorks.slice(0, 3);
  }

  selectCategory(category: WorkCategory): void {
    this.selectedCategory = category;
    this.showAllWorks = false;
  }

  toggleExploreMore(): void {
    this.showAllWorks = !this.showAllWorks;
  }

  openWork(workId: string): void {
    this.modalService.openModal(workId);
  }
}
