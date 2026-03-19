// ...existing code...
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SongsService } from '../services/songs.service';
import { AuthService } from '../services/auth.service';
import { Song } from '../models/song';
import { CartService } from '../services/cart.service';
import { OrdersService } from '../services/orders.service';
import { Order } from '../models/order';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  songs: Song[] = [];
  songForm!: FormGroup;
  isModalOpen = false;
  editingId: string | null = null;
  isAdmin: boolean = false;
  orders: Order[] = [];
  adminView: 'songs' | 'orders' = 'songs';

  constructor(
    private songsService: SongsService,
    private authService: AuthService,
    private router: Router,
    private fb: FormBuilder,
    private alertCtrl: AlertController,
    private cartService: CartService,
    private ordersService: OrdersService
  ) {
    this.initForm();
  }

  goToCart() {
    this.router.navigateByUrl('/cart');
  }

  addToCart(song: Song) {
    this.cartService.addToCart(song);
    // Opcional: mostrar mensaje de éxito
    alert('Canción añadida al carrito');
  }

  ngOnInit() {
    this.loadSongs();
    this.refreshRoleAndOrders();
  }

  ionViewWillEnter() {
    this.loadSongs();
    this.refreshRoleAndOrders();
  }

  private async refreshRoleAndOrders() {
    try {
      this.isAdmin = await this.authService.getUserRole();
      if (this.isAdmin) {
        this.orders = await this.ordersService.getOrdersForAdmin(50);
        // Vista por defecto para admin
        this.adminView = 'songs';
      } else {
        this.orders = [];
      }
    } catch {
      this.isAdmin = false;
      this.orders = [];
    }
  }

  setAdminView(view: unknown) {
    this.adminView = view === 'orders' ? 'orders' : 'songs';
  }

  private initForm() {
    this.songForm = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(2)]],
      artista: ['', [Validators.required]],
      anio: [new Date().getFullYear(), [Validators.required, Validators.min(1900), Validators.max(2100)]],
      precio: [0.99, [Validators.required, Validators.min(0.01), Validators.max(999.99)]]
    });
  }

  loadSongs() {
    this.songs = this.songsService.getAll();
  }

  openModal(song?: Song) {
    this.editingId = song?.id ?? null;
    this.songForm.reset({
      titulo: song?.titulo ?? '',
      artista: song?.artista ?? '',
      anio: song?.anio ?? new Date().getFullYear(),
      precio: song?.precio ?? 0.99
    });
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.editingId = null;
    this.songForm.reset();
  }

  saveSong() {
    if (this.songForm.invalid) return;

    const values = this.songForm.value;
    if (this.editingId) {
      this.songsService.update(this.editingId, values);
    } else {
      this.songsService.create(values);
    }
    this.loadSongs();
    this.closeModal();
  }

  async confirmDelete(song: Song) {
    const alert = await this.alertCtrl.create({
      header: 'Eliminar canción',
      message: `¿Eliminar "${song.titulo}" de ${song.artista}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            this.songsService.delete(song.id);
            this.loadSongs();
          }
        }
      ]
    });
    await alert.present();
  }

  async logout() {
    await this.authService.logoutUser();
    this.router.navigateByUrl('/login');
  }
}
