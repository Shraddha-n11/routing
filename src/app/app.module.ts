import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HomeDashboardComponent } from './components/home-dashboard/home-dashboard.component';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { ProductDashboardComponent } from './components/product-dashboard/product-dashboard.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ProductsFairsComponent } from './components/products-fairs/products-fairs.component';
import {AppRoutingModule} from './app-routing.module';
import { SignUpComponent } from './components/sign-up/sign-up.component'
import { FormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    AppComponent,
    HomeDashboardComponent,
    UserDashboardComponent,
    ProductDashboardComponent,
    NavbarComponent,
    ProductsFairsComponent,
    SignUpComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
