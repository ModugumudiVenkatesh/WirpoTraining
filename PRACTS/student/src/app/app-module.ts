import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule, Routes } from '@angular/router';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Register } from './register/register';
import { Login } from './login/login';
import { Showuser } from './showuser/showuser';
import { Navbar } from './navbar/navbar';
import { Home } from './home/home';
import { EditUser } from './edituser/edituser';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// ✅ Define routes here
const routes: Routes = [
  { path: 'register', component: Register },
  { path: 'login', component: Login },
  { path: 'showuser', component: Showuser },
  { path: 'edituser', component: EditUser },
  { path: '', component: Home } // default route
];

@NgModule({
  declarations: [
    App,
    Register,
    Login,
    Showuser,
    Navbar,
    Home,
    EditUser // ✅ Added here
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule.forRoot(routes), // ✅ Register routes
    MatToolbarModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule {}
