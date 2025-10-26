import { Component,OnInit } from '@angular/core';
import {AfterViewInit,  ViewChild} from '@angular/core';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ModalModule } from '@coreui/angular';
import { MatButtonModule } from '@angular/material/button';
import {
  ButtonCloseDirective,
  ButtonDirective,
  ModalBodyComponent,
  ModalFooterComponent,
  ModalHeaderComponent,
  ModalTitleDirective,
  ModalToggleDirective,
  ModalComponent,
  InputGroupComponent,
  //InputGroupTextDirective,
  FormControlDirective
} from '@coreui/angular';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';




const ASSET_TYPES_STORAGE_KEY = 'asset_data';

// Initial default data (used only if localStorage is empty)
// const DEFAULT_ELEMENT_DATA: PeriodicElement[] = [
//   { position: 1, asset_id: 'H', asset_name: 'Hydrogen', asset_type: 'Gas' },
//   { position: 2, asset_id: 'H', asset_name: 'Hydrogen', asset_type: 'Gas' },
//   { position: 3, asset_id: 'H', asset_name: 'Hydrogen', asset_type: 'Gas' },
// ];

// This variable will hold the mutable data loaded from localStorage or defaults
let ALL_ASSETS: PeriodicElement[] = [];

let ELEMENT_DATA: PeriodicElement[] = [];
@Component({
  selector: 'app-assets-types-list-view',
   standalone: true,
  imports: [MatTableModule, MatPaginatorModule,MatIconModule, MatInputModule, MatFormFieldModule, ModalModule, RouterModule,MatButtonModule, ButtonCloseDirective,
    ModalBodyComponent,
    ModalFooterComponent,ButtonDirective,ModalComponent,FormsModule,InputGroupComponent,FormControlDirective],
  templateUrl: './assets-types-list-view.html',
  styleUrl: './assets-types-list-view.scss'
})
export class AssetsTypesListView implements OnInit, AfterViewInit {  // Implemented AfterViewInit
 constructor(private router: Router ,private route: ActivatedRoute) {}


   displayedColumns: string[] = ['position', 'type_id', 'asset_id','asset_name', 'asset_type','actions'];
  color = 'white';
  dataSource = new MatTableDataSource<PeriodicElement>([]);


    // 1. Properties for new asset type input
  newTypeId: string = '';
  newTypeName: string = '';
  newCategory: string = '';
  currentTypeId: string = '';

   isEditMode = false;
editPosition!: number;



  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild('verticallyCenteredModal') modalComponent!: ModalComponent; // 👈 Get reference to the modal

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

ngOnInit() {
  this.route.queryParams.subscribe(params => {
    this.currentTypeId = params['type_id'];
    this.loadDataFromLocalStorage(this.currentTypeId);
  });
}




applyFilter(event: Event) {
  const filterValue = (event.target as HTMLInputElement).value;
  this.dataSource.filter = filterValue.trim().toLowerCase();
}


onRowClick(row: PeriodicElement) {
  console.log('Clicked Row:', row);
  console.log('Name:', row.asset_name);
   this.router.navigate(['management/AssetsTypesListView']);
}

 // Helper function to save data
  private saveDataToLocalStorage() {
    // Convert the data array to a JSON string and store it
    localStorage.setItem(ASSET_TYPES_STORAGE_KEY, JSON.stringify(ALL_ASSETS));
  }

onDelete(row: PeriodicElement) {
  const confirmDelete = confirm(
    `Are you sure you want to delete asset '${row.asset_name}'?`
  );

  if (confirmDelete) {
    //  1. Remove from ALL_ASSETS (the full stored list)
    ALL_ASSETS = ALL_ASSETS.filter(e => e.position !== row.position);

    //  2. Save updated list back to localStorage
    localStorage.setItem(ASSET_TYPES_STORAGE_KEY, JSON.stringify(ALL_ASSETS));

    // 3. Refresh UI but ONLY show items under current type_id
   ELEMENT_DATA = ALL_ASSETS.filter(
  e => e.type_id === this.currentTypeId
);
this.dataSource.data = ELEMENT_DATA;


    //  4. Adjust paginator if needed
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }

    console.log(`Deleted asset with position ${row.position}`);
  }
}

    // 2. Add Edit and Delete methods
  onEdit(row: PeriodicElement) {
  this.isEditMode = true;
  this.editPosition = row.position;

  // Pre-fill the modal fields
  this.newTypeId = row.asset_id;
  this.newTypeName = row.asset_name;
  this.newCategory = row.asset_type;

  // Open the modal
  this.modalComponent.visible = true;
}


// Helper function to load data
// private loadDataFromLocalStorage(typeId?: string) {
//   const storedData = localStorage.getItem(ASSET_TYPES_STORAGE_KEY);

//   if (storedData) {
//     ALL_ASSETS = JSON.parse(storedData);
//   }

//   // else {
//   //   ALL_ASSETS = DEFAULT_ELEMENT_DATA;
//   // }

//   // Filter assets only for the current typeId
//   const filteredData = typeId
//     ? ALL_ASSETS.filter(e => e.asset_id === typeId)
//     : ALL_ASSETS;

//   // Update the data table with filtered data
//   this.dataSource.data = filteredData;
// }
private loadDataFromLocalStorage(typeId?: string) {
  const storedData = localStorage.getItem(ASSET_TYPES_STORAGE_KEY);
  if (storedData) {
    ALL_ASSETS = JSON.parse(storedData);
  }

  // ✅ Filter by type_id
  const filteredData = typeId
    ? ALL_ASSETS.filter(e => e.type_id === typeId)
    : ALL_ASSETS;

  ELEMENT_DATA = filteredData;
this.dataSource.data = ELEMENT_DATA;
}




// 2. Method to add the new asset type and save it to localStorage
//  onSubmitNewAssetType() {
//   if (this.newTypeName && this.newCategory) {
//     const nextPosition = ALL_ASSETS.length > 0
//       ? Math.max(...ALL_ASSETS.map(e => e.position)) + 1
//       : 1;

//     const newElement: PeriodicElement = {
//       position: nextPosition,
//       asset_id: this.currentTypeId, // linked to selected type
//       asset_name: this.newTypeName,
//       asset_type: this.newCategory
//     };

//     // Add to master list
//     ALL_ASSETS.unshift(newElement);

//     // Save updated master list
//     localStorage.setItem(ASSET_TYPES_STORAGE_KEY, JSON.stringify(ALL_ASSETS));

//     // Filter UI table for current type
//     // this.dataSource.data = ALL_ASSETS.filter(
//     //   e => e.asset_id === this.currentTypeId
//     // );
//     this.dataSource.data = ALL_ASSETS;


//     // Reset and close modal
//     this.newTypeName = '';
//     this.newCategory = '';
//     this.modalComponent.visible = false;
//   } else {
//     console.log('Please fill all fields');
//   }
// }
onSubmitNewAssetType() {
  if (this.newTypeId && this.newTypeName && this.newCategory) {

    if (this.isEditMode) {
      // ✅ EDIT existing record
      const index = ALL_ASSETS.findIndex(
        e => e.position === this.editPosition
      );

      if (index !== -1) {
        ALL_ASSETS[index] = {
          position: this.editPosition,
          type_id: this.currentTypeId, // keep same after edit
          asset_id: this.newTypeId,
          asset_name: this.newTypeName,
          asset_type: this.newCategory
        };
      }

      this.isEditMode = false; // Exit edit mode

    } else {
      // ✅ ADD new record
      const nextPosition =
        ALL_ASSETS.length > 0
          ? Math.max(...ALL_ASSETS.map(e => e.position)) + 1
          : 1;

      const newElement: PeriodicElement = {
        position: nextPosition,
        type_id: this.currentTypeId,
        asset_id: this.newTypeId,
        asset_name: this.newTypeName,
        asset_type: this.newCategory
      };

      ALL_ASSETS.unshift(newElement);
    }

    // ✅ Save to localStorage
    localStorage.setItem(ASSET_TYPES_STORAGE_KEY, JSON.stringify(ALL_ASSETS));

    // ✅ Refresh the filtered table
   ELEMENT_DATA = ALL_ASSETS.filter(
  e => e.type_id === this.currentTypeId
);
this.dataSource.data = ELEMENT_DATA;
;

    // ✅ Reset inputs and close modal
    this.newTypeId = '';
    this.newTypeName = '';
    this.newCategory = '';
    this.modalComponent.visible = false;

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
  asset_id: string,
   type_id: string;
  asset_name: string,
  asset_type: string,
  position: number;
}




// const ELEMENT_DATA: PeriodicElement[] = [
//   { position: 1, asset_id: 'H', asset_name: 'Hydrogen', asset_type: 'Gas' },
//   { position: 2, asset_id: 'He', asset_name: 'Helium', asset_type: 'Gas' },
//   { position: 3, asset_id: 'Li', asset_name: 'Lithium', asset_type: 'Solid' },
// ];
