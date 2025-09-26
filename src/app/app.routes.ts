import { Routes } from '@angular/router';
import { Mainform } from './mainform/mainform';
import { Header } from './header/header';
export const routes: Routes = [
    {path: '', component:Header},
    {path: 'form', component:Mainform}
];
