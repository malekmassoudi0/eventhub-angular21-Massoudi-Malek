import { Component, computed, signal } from '@angular/core';
import { EventCard } from '../event-card/event-card';
import { EVENTS } from '../events.data';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  events = signal(EVENTS);
  categories = ['Tous', 'Atelier', 'Conférence', 'Sport'];
  selected = signal('Tous');
  favorites = signal<number[]>([]);
  favoriteCount = computed(() => this.favorites().length);
  filtered = computed(() =>
    this.selected() === 'Tous'
      ? this.events()
      : this.events().filter((e) => e.category === this.selected()),
  );

  toggle(id: number) {
    this.favorites.update((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  }
}
