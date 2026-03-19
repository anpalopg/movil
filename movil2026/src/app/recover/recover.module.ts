import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { RecoverPageRoutingModule } from './recover-routing.module';
import { RecoverPage } from './recover.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    RecoverPageRoutingModule
  ],
  declarations: [RecoverPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class RecoverPageModule {}
