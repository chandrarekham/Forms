import { NgModel } from '@angular/forms';
import { Routes } from '@angular/router';
import { Temp } from './temp/temp';
import { React } from './react/react';


export const routes: Routes = [
// {path : '', redirectTo: 'temp', pathMatch: 'full'},
    {path : 'temp', component: Temp},
    {path : 'react', component: React},
];
