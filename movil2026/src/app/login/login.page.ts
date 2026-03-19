import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';
import { FormGroup, Validators, FormBuilder } from '@angular/forms';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {
  loginForm!: FormGroup;

  constructor(
    private FB: FormBuilder,
    private AC: AlertController,
    private AS: AuthService,
    private r: Router
  ) {
    this.buildForm();
  }

  ngOnInit() {}

  async ingresoUsuario(event: Event): Promise<void> {
    event.preventDefault();
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;
      try {
        const credential = await this.AS.loginUser(email, password);
        if (credential.user) {
          await this.AS.ensureUserProfile(credential.user.uid, credential.user.email);
        }
        this.r.navigateByUrl('/home');
      } catch (error: any) {
        const alerta = await this.AC.create({
          header: 'Error',
          message: error.message,
          buttons: [{ text: 'OK', role: 'cancel' }]
        });
        await alerta.present();
      }
    }
  }

  private buildForm() {
    this.loginForm = this.FB.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  get emailField() {
    return this.loginForm.get('email');
  }
  get passField() {
    return this.loginForm.get('password');
  }
}
