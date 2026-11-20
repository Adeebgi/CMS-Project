import { Routes } from '@angular/router';
import { PublicModule } from './public/public-module';

export const routes: Routes = [

//angular route configuration: impelementing of lazy loading for the root URL
    { path: '', loadChildren:()=> import('./public/public-module').then (m=>m.PublicModule)}, 
    {path: 'admin', loadChildren: ()=> import('./admin/admin-module').then (m => m.AdminModule)}
];
