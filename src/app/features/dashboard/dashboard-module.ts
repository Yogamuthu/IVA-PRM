import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { DashboardView } from './dashboard-view/dashboard-view';
import { VehicleListView } from './vehicle-list-view/vehicle-list-view';

const routes: Routes = [
  { path : '', component: VehicleListView},
  { path: 'DashboardView', component: DashboardView }
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class DashboardModule { }
