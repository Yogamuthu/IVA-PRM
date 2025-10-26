import { Component, AfterViewInit, ViewChild, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Router, RouterModule } from '@angular/router';
import { ModalModule,  FormSelectDirective } from '@coreui/angular';
import { MatButtonModule } from '@angular/material/button';
import { FormControl, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ReplaySubject, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { NgxMatSelectSearchModule } from 'ngx-mat-select-search';
import { MatProgressBarModule } from '@angular/material/progress-bar';


@Component({
  selector: 'app-vehicle-list-view',
    standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatInputModule,
    MatFormFieldModule,
    ModalModule,
    RouterModule,
    MatButtonModule,
    ReactiveFormsModule,
    FormsModule,
    MatSelectModule,
    MatIconModule,
    NgxMatSelectSearchModule,
     FormSelectDirective,
     MatProgressBarModule
],
   templateUrl: './vehicle-list-view.html',
  styleUrl: './vehicle-list-view.scss'
  
})

export class VehicleListView implements AfterViewInit, OnInit, OnDestroy {


  constructor(private router: Router) {}


   // ------------------------- TABLE --------------------------------

   color = 'white';
  displayedColumns: string[] = ['serialnumber', 'typeid', 'typename', 'category'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  onRowClick(row: PeriodicElement) {
    console.log('Clicked Row:', row);
   
    this.router.navigate(['dashboard/DashboardView']);
  }



loadInitialAssetCategoryData(): AssetCategory[] {
    // This is the data that will bind to your CoreUI select dropdown.
    return [
      { id: 101, name: 'Equipment' },
      { id: 102, name: 'Heavy Machinery' },
      { id: 103, name: 'Construction Materials' },
      { id: 104, name: 'Safety Gear' },
    ];
  }



  
loadInitialAssetStatusData(): AssetStatus[] {
    // This is the data that will bind to your CoreUI select dropdown.
    return [
      { id: 101, status: 'Working' },
      { id: 102, status: 'Stopped' },

    ];
  }
  //dropdown filter Asset Category  variables
  assetCategories: AssetCategory[] = []; 
  selectedCategoryName: string | null = null;

 //dropdown filter Asset Status  variables
  assetStatus: AssetStatus[] = []; 
  selectedAssetStatusName: string | null = null;

  // ------------------------- DROPDOWN FILTER --------------------------------
  public Assets: Asset[] = ASSETS;
  public assetCtrl: FormControl<Asset | null> = new FormControl(null);
  public AssetFilterCtrl: FormControl<string | null> = new FormControl('');
  public filteredAssets: ReplaySubject<Asset[]> = new ReplaySubject<Asset[]>(1);
  protected _onDestroy = new Subject<void>();

 ngOnInit(): void {

    // For this example, we'll simulate the data fetching/binding:
    this.assetCategories = this.loadInitialAssetCategoryData(); 

    this.assetStatus = this.loadInitialAssetStatusData(); 


    // Optionally set a default value after the data is loaded
    this.selectedCategoryName = "Heavy Machinery";

     this.selectedAssetStatusName = "Working";

  // Initial asset list
  this.filteredAssets.next(this.Assets.slice());

  // Search filter subscription
  this.AssetFilterCtrl.valueChanges
    .pipe(takeUntil(this._onDestroy))
    .subscribe(() => this.filterBanks());

  // Selected asset subscription
  this.assetCtrl.valueChanges
    .pipe(takeUntil(this._onDestroy))
    .subscribe(selectedAsset => {
      console.log('Selected asset:', selectedAsset);

      if (selectedAsset) {
        this.dataSource.data = ELEMENT_DATA.filter(
          element => element.asset_id === Number(selectedAsset.id)
        );
      } else {
        this.dataSource.data = ELEMENT_DATA;
      }

      if (this.paginator) this.paginator.firstPage();
    });

  // Set default asset **after subscription**
 const defaultAsset = this.Assets.find(a => a.id === '5'); // Fuel truck
this.assetCtrl.setValue(defaultAsset || null);
}


  ngOnDestroy(): void {
    this._onDestroy.next();
    this._onDestroy.complete();
  }

  protected filterBanks(): void {
    if (!this.Assets) return;
    let search = this.AssetFilterCtrl.value;
    if (!search) {
      this.filteredAssets.next(this.Assets.slice());
      return;
    } else {
      search = search.toLowerCase();
    }
    this.filteredAssets.next(
      this.Assets.filter(asset => asset.name.toLowerCase().includes(search!))
    );
  }
}

// ------------------------- INTERFACES & DATA --------------------------------

interface PeriodicElement {
  serialnumber: number;
  typeid: string;
  typename: string;
  category: string;
  asset_id: number;
}

const ELEMENT_DATA: PeriodicElement[] = [
  { serialnumber: 1, typeid: 'P1001',typename: 'rig',category: 'equipment', asset_id: 1 },
  { serialnumber: 2, typeid: 'P1002',typename: 'trilling',category: 'equipment', asset_id: 1 },
  { serialnumber: 3, typeid: 'P1003',typename: 'excavator',category: 'equipment', asset_id: 1 },
  { serialnumber: 4, typeid: 'P1004',typename: 'bulldozer',category: 'equipment', asset_id: 1 },
  { serialnumber: 5, typeid: 'P1005',typename: 'crane',category: 'equipment', asset_id: 1 },
  { serialnumber: 6, typeid: 'P1006',typename: 'forklift',category: 'equipment', asset_id: 1 },
  { serialnumber: 7, typeid: 'P1007',typename: 'dump truck',category: 'Heavy Machinery', asset_id: 1 },
  { serialnumber: 8, typeid: 'P1008',typename: 'water truck',category: 'Heavy Machinery', asset_id: 1 },
  { serialnumber: 9, typeid: 'P1009',typename: 'fuel truck',category: 'Heavy Machinery', asset_id: 1 },
  { serialnumber: 10, typeid: 'P1010',typename: 'service truck',category: 'Heavy Machinery', asset_id: 1 },
  { serialnumber: 11, typeid: 'P1011',typename: 'mobile crane',category: 'Heavy Machinery', asset_id: 1 },
  { serialnumber: 12, typeid: 'P1012',typename: 'tower crane',category: 'Heavy Machinery', asset_id: 2 },
  { serialnumber: 13, typeid: 'P1013',typename: 'backhoe loader',category: 'equipment', asset_id: 3 },
  { serialnumber: 14, typeid: 'P1014',typename: 'road roller',category: 'equipment', asset_id: 4 },
  { serialnumber: 15, typeid: 'P1015',typename: 'grader',category: 'equipment', asset_id: 5 },
  { serialnumber: 16, typeid: 'P1016',typename: 'paver',category: 'equipment', asset_id: 1 },
  { serialnumber: 17, typeid: 'P1017',typename: 'compactor',category: 'equipment', asset_id: 2 },
  { serialnumber: 18, typeid: 'P1018',typename: 'scraper',category: 'equipment', asset_id: 3 },
  { serialnumber: 19, typeid: 'P1019',typename: 'roller',category: 'equipment', asset_id: 4 },
  { serialnumber: 20, typeid: 'P1020',typename: 'concrete mixer',category: 'equipment', asset_id: 5 }
];

interface Asset {
  id: string;
  name: string;
}

const ASSETS: Asset[] =[
  { id: '1', name: 'Pilling rig' },
  { id: '2', name: 'Excavator' },
  { id: '3', name: 'Crane' },
  { id: '4', name: 'Dump truck' },
  { id: '5', name: 'Fuel truck' }
];


interface AssetCategory {
  id: number;
  name: string;
}

interface AssetStatus {
  id: number;
  status: string;
}
