import { Component, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EVENTS } from '../../../../constants/events.constants';
import type { Event as EventModel } from '../../../../models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  events = signal<EventModel[]>(EVENTS);

  featuredEvents = computed(() =>
    this.events().filter((e: any) => e.featured).slice(0, 3)
  );

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  getDaysUntil(dateStr: string): number {
    const eventDate = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffTime = eventDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  getRegistrationPercent(event: EventModel): number {
    return Math.round((event.registered / event.capacity) * 100);
  }
}