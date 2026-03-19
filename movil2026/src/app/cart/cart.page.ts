import { Component } from '@angular/core';
import { CartService } from '../services/cart.service';
import { CartItem } from '../models/cart-item';
import { OrdersService } from '../services/orders.service';

import { AlertController, IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class CartPage {
  cartItems: CartItem[] = [];
  total = 0;

  constructor(
    private cartService: CartService,
    private ordersService: OrdersService,
    private alertCtrl: AlertController
  ) {}

  ionViewWillEnter() {
    this.loadCart();
  }

  loadCart() {
    this.cartItems = this.cartService.getItems();
    this.total = this.cartService.getTotal();
  }

  removeItem(songId: string) {
    this.cartService.removeFromCart(songId);
    this.loadCart();
  }

  inc(songId: string) {
    this.cartService.increase(songId);
    this.loadCart();
  }

  dec(songId: string) {
    this.cartService.decrease(songId);
    this.loadCart();
  }

  clearCart() {
    this.cartService.clearCart();
    this.loadCart();
  }

  async checkout() {
    if (this.cartItems.length === 0) return;
    try {
      await this.ordersService.createOrderFromCart(this.cartItems, this.total);
      const ok = await this.alertCtrl.create({
        header: 'Compra realizada',
        message: '¡Gracias por tu compra!',
        buttons: ['OK']
      });
      await ok.present();
      this.clearCart();
    } catch (e: any) {
      const msg = e?.message ?? 'No se pudo completar la compra. Revisa tus reglas de Firestore.';
      const err = await this.alertCtrl.create({
        header: 'Error',
        message: msg,
        buttons: ['OK']
      });
      await err.present();
    }
  }
}
