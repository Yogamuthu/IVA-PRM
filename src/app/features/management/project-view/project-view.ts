import { Component, AfterViewInit, ViewChild  ,OnInit} from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Router, RouterModule } from '@angular/router';
import { ModalModule, FormControlDirective, InputGroupComponent, ModalComponent } from '@coreui/angular';
import { MatButtonModule  } from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {ChangeDetectionStrategy} from '@angular/core';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {provideNativeDateAdapter} from '@angular/material/core';
import {
  ButtonCloseDirective,
  ButtonDirective,
  ModalBodyComponent,
  ModalFooterComponent,
  ModalHeaderComponent,
  ModalTitleDirective,
  ModalToggleDirective,TooltipDirective
} from '@coreui/angular';
import { FormsModule } from '@angular/forms'; // 👈 Import FormsModule for two-way binding
import { MatNativeDateModule } from '@angular/material/core'; // 👈 Crucial module
import { formatDate } from '@angular/common';


const ASSET_TYPES_STORAGE_KEY = 'project_data';

// Initial default data (used only if localStorage is empty)
// const DEFAULT_ELEMENT_DATA: PeriodicElement[] = [
//   { position: 1, type_id: 'DMP', type_name: 'Hydrogen', category: 'Gas' },
//   { position: 2, type_id: 'He', type_name: 'Helium', category: 'Gas' },
//   { position: 3, type_id: 'Li', type_name: 'Lithium', category: 'Solid' },
// ];

// This variable will hold the mutable data loaded from localStorage or defaults
let ELEMENT_DATA: PeriodicElement[] = [];

@Component({
   selector: 'app-project-view',
  // ⚠️ Added FormsModule to imports
  imports: [MatTableModule, MatPaginatorModule, MatInputModule,MatIconModule, MatFormFieldModule, ModalModule, RouterModule, MatButtonModule, ButtonDirective,
    ModalToggleDirective,
    ModalComponent,
    ModalHeaderComponent,
    ModalTitleDirective,
    ButtonCloseDirective,
    ModalBodyComponent,
    ModalFooterComponent, InputGroupComponent, FormControlDirective,
    FormsModule,MatFormFieldModule, MatInputModule, MatDatepickerModule ,MatNativeDateModule,TooltipDirective// 👈 Add FormsModule here
  ],
  templateUrl: './project-view.html',
  styleUrl: './project-view.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectView implements OnInit, AfterViewInit {  // Implemented AfterViewInit

  constructor(private router: Router) { }

  displayedColumns: string[] = ['position', 'project_id', 'project_name', 'start_date','end_date','actions'];
  color = 'white';
  // Use the mutable ELEMENT_DATA directly
  dataSource = new MatTableDataSource<PeriodicElement>([]);

  // 1. Properties for new asset type input
  newTypeId: string = '';
  newTypeName: string = '';
 newCategory: Date | null = null;
newCategory1: Date | null = null;


  isEditMode = false;
editPosition!: number;
 tooltipText = 'EDIT';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild('verticallyCenteredModal') modalComponent!: ModalComponent; // 👈 Get reference to the modal

  ngOnInit() {
    this.loadDataFromLocalStorage();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }
// Helper function to load data
  private loadDataFromLocalStorage() {
    const storedData = localStorage.getItem(ASSET_TYPES_STORAGE_KEY);
    if (storedData) {
      // Parse the stored JSON data
      ELEMENT_DATA = JSON.parse(storedData);
    }
    //  else {
    //   ELEMENT_DATA = DEFAULT_ELEMENT_DATA;
    // }
    // Set the loaded data to the table data source
    this.dataSource.data = ELEMENT_DATA;
  }

  // Helper function to save data
  private saveDataToLocalStorage() {
    // Convert the data array to a JSON string and store it
    localStorage.setItem(ASSET_TYPES_STORAGE_KEY, JSON.stringify(ELEMENT_DATA));
  }


  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }



    // 2. Add Edit and Delete methods
 onEdit(row: PeriodicElement) {
  this.isEditMode = true;
  this.editPosition = row.position;

  // Pre-fill text fields
  this.newTypeId = row.project_id;
  this.newTypeName = row.project_name;

  // Convert string → Date (for Material datepicker)
  this.newCategory = row.start_date ? new Date(row.start_date) : null;
  this.newCategory1 = row.end_date ? new Date(row.end_date) : null;

  // Open modal
  this.modalComponent.visible = true;
}



  onDelete(row: PeriodicElement) {
  const confirmDelete = confirm(
    `Are you sure you want to delete project '${row.project_name}'?`
  );

  if (confirmDelete) {
    // 1. Remove the item from ELEMENT_DATA
    ELEMENT_DATA = ELEMENT_DATA.filter(e => e.position !== row.position);

    // 2. Save updated data to localStorage
    this.saveDataToLocalStorage();

    // 3. Refresh the table
    this.dataSource.data = ELEMENT_DATA;

    // 4. Reset paginator if needed
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }

    console.log(`Deleted asset with position ${row.position}`);
  }
}


  onRowClick(row: PeriodicElement) {
    console.log('Clicked Row:', row);
  //   this.router.navigate(['management/AssetsTypesListView'], {
  //   queryParams: { type_id: row.type_id }
  // });
  }

  // 2. Method to add the new asset type and save it to localStorage
  onSubmitNewAssetType() {
  if (this.newTypeId && this.newTypeName && this.newCategory) {

    if (this.isEditMode) {
      // ✅ Update existing record
      const index = ELEMENT_DATA.findIndex(
        e => e.position === this.editPosition
      );

      if (index !== -1) {
        ELEMENT_DATA[index] = {
          position: this.editPosition,
          project_id: this.newTypeId,
          project_name: this.newTypeName,
          start_date: this.newCategory,
          end_date: this.newCategory1 ?? ''
        };
      }

      this.isEditMode = false; // Exit edit mode

    } else {
      // ✅ Add new record
      const nextPosition =
        ELEMENT_DATA.length > 0
          ? Math.max(...ELEMENT_DATA.map(e => e.position)) + 1
          : 1;

             const formattedStart = this.newCategory
  ? formatDate(this.newCategory, 'MM/dd/yyyy', 'en-US')
  : '';

const formattedEnd = this.newCategory1
  ? formatDate(this.newCategory1, 'MM/dd/yyyy', 'en-US')
  : '';

      const newElement: PeriodicElement = {
        position: nextPosition,
       project_id: this.newTypeId,
          project_name: this.newTypeName,
          start_date:formattedStart,
          end_date:formattedEnd
      };

      ELEMENT_DATA.unshift(newElement);

this.newCategory = null;
this.newCategory1 = null;


    }

    // ✅ Save to localStorage & refresh UI
    this.saveDataToLocalStorage();
    this.dataSource.data = ELEMENT_DATA;

    // ✅ Reset fields and close modal
    this.newTypeId = '';
    this.newTypeName = '';
    this.newCategory = null;
    this.newCategory1 = null;
    this.modalComponent.visible = false;

    // ✅ Optional paginator reset
    if (this.dataSource.paginator) {
      setTimeout(() => {
        this.dataSource.paginator!.firstPage();
      }, 0);
    }

  } else {
    console.log('Please fill all fields');
  }
}

}

interface PeriodicElement {
  project_id: string,
  project_name: string,
  start_date: Date | string; // Allow either
  end_date: Date | string;
  position: number;
}


// // Make this array mutable (using 'let' or keeping as 'const' but knowing array methods work)
// const ELEMENT_DATA: PeriodicElement[] = [
//   { position: 1, type_id: 'H', type_name: 'Hydrogen', category: 'Gas' },
//   { position: 2, type_id: 'He', type_name: 'Helium', category: 'Gas' },
//   { position: 3, type_id: 'Li', type_name: 'Lithium', category: 'Solid' },
// ];