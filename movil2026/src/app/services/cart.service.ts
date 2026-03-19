import { Injectable } from '@angular/core';
import { CartItem } from '../models/cart-item';
import { Song } from '../models/song';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private items: CartItem[] = [];
  private readonly storageKey = 'movil2026_cart_v1';

  constructor() {
    this.loadFromStorage();
  }

  getItems(): CartItem[] {
    return [...this.items];
  }

  getTotal(): number {
    return this.items.reduce((acc, item) => acc + item.song.precio * item.quantity, 0);
  }

  addToCart(song: Song): void {
    const item = this.items.find(i => i.song.id === song.id);
    if (item) {
      item.quantity++;
    } else {
      this.items.push({ song, quantity: 1 });
    }
    this.saveToStorage();
  }

  decrease(songId: string): void {
    const item = this.items.find(i => i.song.id === songId);
    if (!item) return;
    item.quantity--;
    if (item.quantity <= 0) {
      this.items = this.items.filter(i => i.song.id !== songId);
    }
    this.saveToStorage();
  }

  increase(songId: string): void {
    const item = this.items.find(i => i.song.id === songId);
    if (!item) return;
    item.quantity++;
    this.saveToStorage();
  }

  removeFromCart(songId: string): void {
    this.items = this.items.filter(i => i.song.id !== songId);
    this.saveToStorage();
  }

  clearCart(): void {
    this.items = [];
    this.saveToStorage();
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.items));
    } catch {
      // ignore
    }
  }

  private loadFromStorage(): void {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw) as CartItem[];
      if (Array.isArray(parsed)) this.items = parsed;
    } catch {
      this.items = [];
    }
  }
}
