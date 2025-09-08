import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Register } from './register/register';
import { Login } from './login/login';
import { Showuser } from './showuser/showuser';
import { Home } from './home/home';

const routes: Routes = [
  {
    path: "register",
    component: Register
  },
  {
    path:"login",
    component: Login
  },
  {
    path: "showuser",
    component: Showuser
  },
  {
    path:"",
    component:Home
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
