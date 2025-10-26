import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ManagementView } from './management-view/management-view';
import { AssetsListView } from './assets-list-view/assets-list-view';
import { AssetsTypesListView } from './assets-types-list-view/assets-types-list-view';
import { ProjectView } from './project-view/project-view';
import {
  ModalModule,
  ButtonCloseDirective,
  ButtonDirective,
  ModalBodyComponent,
  ModalFooterComponent,
  ModalHeaderComponent,
  ModalTitleDirective,
  ModalToggleDirective,
  ModalComponent,
  InputGroupComponent,
  InputGroupTextDirective,
  FormControlDirective,
} from '@coreui/angular';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms'; // 👈 Import FormsModule for two-way binding
import { OperatorView } from './operator-view/operator-view';
import { PileView } from './pile-view/pile-view';
import { MapProjectDetails } from './map-project-details/map-project-details';
import { MapProjectView } from './map-project-view/map-project-view';

const routes: Routes = [
 {path : '', component: ManagementView},
 {path : 'AssetsListView', component: AssetsListView},
 {path : 'AssetsListView/AssetsTypesListView', component: AssetsTypesListView},
  {path : 'ProjectView', component: ProjectView},
  {path : 'OperatorView', component: OperatorView},
  {path : 'PileView', component: PileView},
   {path : 'MapProjectDetails', component: MapProjectDetails},
   {path : 'MapProjectView', component: MapProjectView}
];


@NgModule({
// declarations: [ManagementView, AssetsListView, AssetsTypesListView],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule, // 👈 Add FormsModule here
    // 👈 ADD ALL REQUIRED SHARED/EXTERNAL MODULES HERE
    MatTableModule,
    MatPaginatorModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    ModalModule,
    ButtonCloseDirective,
    ButtonDirective,
    ModalBodyComponent,
    ModalFooterComponent,
    ModalHeaderComponent,
    ModalTitleDirective,
    ModalToggleDirective,
    ModalComponent,
    InputGroupComponent,
    InputGroupTextDirective,
    FormControlDirective,
  ],
    exports: [RouterModule]
})
export class ManagementModule { }

