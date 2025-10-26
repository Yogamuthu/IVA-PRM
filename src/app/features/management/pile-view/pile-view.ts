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
import {
  ButtonCloseDirective,
  ButtonDirective,
  ModalBodyComponent,
  ModalFooterComponent,
  ModalHeaderComponent,
  ModalTitleDirective,
  ModalToggleDirective,
} from '@coreui/angular';
import { FormsModule } from '@angular/forms'; // 👈 Import FormsModule for two-way binding

const ASSET_TYPES_STORAGE_KEY = 'pile_data';

// Initial default data (used only if localStorage is empty)
// const DEFAULT_ELEMENT_DATA: PeriodicElement[] = [
//   { position: 1, pile_id: 'DMP', pile_number: 'Hydrogen', depth: 'Gas' },
//   { position: 2, pile_id: 'He', pile_number: 'Helium', depth: 'Gas' },
//   { position: 3, pile_id: 'Li', pile_number: 'Lithium', depth: 'Solid' },
// ];

// This variable will hold the mutable data loaded from localStorage or defaults
let ELEMENT_DATA: PeriodicElement[] = [];

@Component({
   selector: 'app-pile-view',
  // ⚠️ Added FormsModule to imports
  imports: [MatTableModule, MatPaginatorModule, MatInputModule,MatIconModule, MatFormFieldModule, ModalModule, RouterModule, MatButtonModule, ButtonDirective,
    ModalToggleDirective,
    ModalComponent,
    ModalHeaderComponent,
    ModalTitleDirective,
    ButtonCloseDirective,
    ModalBodyComponent,
    ModalFooterComponent, InputGroupComponent, FormControlDirective,
    FormsModule // 👈 Add FormsModule here
  ],
  templateUrl: './pile-view.html',
  styleUrl: './pile-view.scss'
})
export class PileView implements OnInit, AfterViewInit {  // Implemented AfterViewInit

  constructor(private router: Router) { }

  displayedColumns: string[] = ['position', 'pile_id', 'pile_number', 'depth','dimension','actions'];
  color = 'white';
  // Use the mutable ELEMENT_DATA directly
  dataSource = new MatTableDataSource<PeriodicElement>([]);

  // 1. Properties for new asset type input
  newTypeId: string = '';
  newTypeName: string = '';
  newCategory: string = '';
  newDimension: string = '';

  isEditMode = false;
editPosition!: number;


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

  // Pre-fill the modal fields
  this.newTypeId = row.pile_id;
  this.newTypeName = row.pile_number;
  this.newCategory = row.depth;
   this.newDimension = row.dimension;

  // Open the modal
  this.modalComponent.visible = true;
}


  onDelete(row: PeriodicElement) {
  const confirmDelete = confirm(
    `Are you sure you want to delete asset type '${row.pile_number}'?`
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
    this.router.navigate(['management/AssetsTypesListView'], {
    queryParams: { pile_id: row.pile_id }
  });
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
          pile_id: this.newTypeId,
          pile_number: this.newTypeName,
          depth: this.newCategory,
           dimension: this.newDimension
        };
      }

      this.isEditMode = false; // Exit edit mode

    } else {
      // ✅ Add new record
      const nextPosition =
        ELEMENT_DATA.length > 0
          ? Math.max(...ELEMENT_DATA.map(e => e.position)) + 1
          : 1;

      const newElement: PeriodicElement = {
        position: nextPosition,
        pile_id: this.newTypeId,
        pile_number: this.newTypeName,
        depth: this.newCategory,
        dimension: this.newDimension
      };

      ELEMENT_DATA.unshift(newElement);
    }

    // ✅ Save to localStorage & refresh UI
    this.saveDataToLocalStorage();
    this.dataSource.data = ELEMENT_DATA;

    // ✅ Reset fields and close modal
    this.newTypeId = '';
    this.newTypeName = '';
    this.newCategory = '';
    this.newDimension = '';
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
  pile_id: string,
  pile_number: string,
  depth: string,
  dimension: string,
  position: number;
}


// // Make this array mutable (using 'let' or keeping as 'const' but knowing array methods work)
// const ELEMENT_DATA: PeriodicElement[] = [
//   { position: 1, pile_id: 'H', pile_number: 'Hydrogen', depth: 'Gas' },
//   { position: 2, pile_id: 'He', pile_number: 'Helium', depth: 'Gas' },
//   { position: 3, pile_id: 'Li', pile_number: 'Lithium', depth: 'Solid' },
// ];