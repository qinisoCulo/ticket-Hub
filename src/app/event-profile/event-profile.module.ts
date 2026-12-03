import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EventProfilePageRoutingModule } from './event-profile-routing.module';

import { EventProfilePage } from './event-profile.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EventProfilePageRoutingModule
  ],
  //declarations: [EventProfilePage]
})
export class EventProfilePageModule {}
