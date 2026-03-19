import { Injectable } from '@angular/core';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';
import { CartItem } from '../models/cart-item';
import { Order } from '../models/order';

@Injectable({
  providedIn: 'root'
})
export class OrdersService {
  async createOrderFromCart(items: CartItem[], total: number): Promise<void> {
    const user = firebase.auth().currentUser;
    if (!user) {
      throw new Error('Usuario no autenticado');
    }

    const payload = {
      userId: user.uid,
      userEmail: user.email ?? '',
      items,
      total,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    await firebase.firestore().collection('orders').add(payload);
  }

  async getOrdersForAdmin(limit: number = 50): Promise<Order[]> {
    try {
      const snap = await firebase
        .firestore()
        .collection('orders')
        .orderBy('createdAt', 'desc')
        .limit(limit)
        .get();

      return snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })) as Order[];
    } catch {
      return [];
    }
  }

  async getOrdersForUser(uid: string, limit: number = 50): Promise<Order[]> {
    try {
      const snap = await firebase
        .firestore()
        .collection('orders')
        .where('userId', '==', uid)
        .orderBy('createdAt', 'desc')
        .limit(limit)
        .get();

      return snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })) as Order[];
    } catch {
      return [];
    }
  }
}

