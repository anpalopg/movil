import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';
import { FormGroup, Validators, FormBuilder } from '@angular/forms';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false
})
export class RegisterPage implements OnInit {

  registerForm: FormGroup = this.FB.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  constructor(
    private FB: FormBuilder,
    private AC: AlertController,
    private AS: AuthService,
    private r: Router
  ) {
    this.buildForm();
  }

  ngOnInit() {}

  async registerUsuario(event: Event): Promise<void> {
    event.preventDefault();

    if (this.registerForm.valid) {
      const { email, password } = this.registerForm.value;

      try {
        await this.AS.signUser(email, password);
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
    this.registerForm = this.FB.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  get emailField(){return this.registerForm.get('email');}
  get passField(){return this.registerForm.get('password');}

}
