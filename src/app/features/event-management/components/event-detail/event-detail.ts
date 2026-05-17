import { Component, signal, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EVENTS } from '../../../../constants/events.constants';
import type { Event as EventModel } from '../../../../models';

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './event-detail.html',
  styleUrl: './event-detail.css',
})
export class EventDetail {
  eventId = input<string>('');

  showRegistrationModal = signal(false);
  registrationSuccess = signal(false);

  event = computed(() =>
    EVENTS.find((e: any) => e.id === this.eventId()) as EventModel | undefined
  );

  relatedEvents = computed(() =>
    EVENTS.filter((e: any) => e.id !== this.eventId()).slice(0, 3)
  );

  getDaysUntil(dateStr: string): number {
    const eventDate = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffTime = eventDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  }

  formatShortDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  getSpeakerInitials(name: string): string {
    return name.split(' ').map((n: any) => n[0]).join('').toUpperCase();
  }

  getRegistrationPercent(event: EventModel): number {
    return Math.round((event.registered / event.capacity) * 100);
  }

  openRegistration(): void {
    this.showRegistrationModal.set(true);
    this.registrationSuccess.set(false);
  }

  closeRegistration(): void {
    this.showRegistrationModal.set(false);
    this.registrationSuccess.set(false);
  }

  confirmRegistration(): void {
    this.registrationSuccess.set(true);
  }

  // ── Auto-stubbed by template-field-drift validator ──
  ev: any = null;
}