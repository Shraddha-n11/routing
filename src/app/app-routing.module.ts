import { HomeDashboardComponent } from './components/home-dashboard/home-dashboard.component';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { ProductDashboardComponent } from './components/product-dashboard/product-dashboard.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ProductsFairsComponent } from './components/products-fairs/products-fairs.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SignUpComponent } from './components/sign-up/sign-up.component'


const route : Routes=[
    {
        path:'home', // BASE_URL
        component: HomeDashboardComponent 
    },

    {
        path:'', // BASE_URL/navbar
        redirectTo:'home',
        pathMatch:'full'
    },

     {
        path:'user', // BASE_URL/user
        component: UserDashboardComponent 
    },

     {
        path:'product', // BASE_URL/product
        component: ProductDashboardComponent 
    },

     {
        path:'fairs', // BASE_URL/navbar
        component: ProductsFairsComponent 
    },

    {
        path:'sign-up', // BASE_URL/sign-up
        component: SignUpComponent 
    }
]

@NgModule({
    imports:[RouterModule.forRoot(route)],
    exports:[RouterModule]
})

export class AppRoutingModule{

}
    