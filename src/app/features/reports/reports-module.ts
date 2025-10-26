import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReportView } from './report-view/report-view';

const routes: Routes = [
 {path : '', component: ReportView},
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,RouterModule.forChild(routes)
  ],
    exports: [RouterModule]
})
export class ReportsModule { }
