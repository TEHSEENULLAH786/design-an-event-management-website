import { Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EVENTS, CATEGORIES } from '../../../../constants/events.constants';
import type { Event as EventModel } from '../../../../models';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events {
  events = signal<EventModel[]>(EVENTS);
  activeCategory = signal<typeof CATEGORIES[number]>('All');
  searchQuery = signal('');
  priceRange = signal<string>('All');

  readonly categories = CATEGORIES;
  readonly priceRanges = ['All', 'Free', 'Paid'];

  filteredEvents = computed(() => {
    let result = this.events();

    if (this.activeCategory() !== 'All') {
      result = result.filter((e: any) => e.category === this.activeCategory());
    }

    const query = this.searchQuery().toLowerCase().trim();
    if (query) {
      result = result.filter((e: any) =>
        e.title.toLowerCase().includes(query) ||
        e.description.toLowerCase().includes(query) ||
        e.location.toLowerCase().includes(query) ||
        e.tags.some((t: any) => t.toLowerCase().includes(query))
      );
    }

    if (this.priceRange() === 'Free') {
      result = result.filter((e: any) => e.price === 0);
    } else if (this.priceRange() === 'Paid') {
      result = result.filter((e: any) => e.price > 0);
    }

    return result;
  });

  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  setCategory(category: typeof CATEGORIES[number]): void {
    this.activeCategory.set(category);
  }

  setPriceRange(range: string): void {
    this.priceRange.set(range);
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  getRegistrationPercent(event: EventModel): number {
    return Math.round((event.registered / event.capacity) * 100);
  }
}