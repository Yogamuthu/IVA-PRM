import { Component, AfterViewInit, ViewChild, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from '@coreui/angular';
// import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { FormControl, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ReplaySubject, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MatSelectModule } from '@angular/material/select';
import { NgxMatSelectSearchModule } from 'ngx-mat-select-search';
import {ChangeDetectionStrategy} from '@angular/core';
import {MatTimepickerModule} from '@angular/material/timepicker';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {provideNativeDateAdapter} from '@angular/material/core';
import {MatDatepickerModule} from '@angular/material/datepicker';

@Component({
  selector: 'app-map-project-view',
 imports: [ButtonModule, ReactiveFormsModule,FormsModule,MatSelectModule,
    NgxMatSelectSearchModule,  CommonModule ,MatFormFieldModule,
    MatInputModule,
    MatTimepickerModule,
    MatDatepickerModule
  ],
  templateUrl: './map-project-view.html',
  styleUrl: './map-project-view.scss',
  providers: [provideNativeDateAdapter()],
   changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MapProjectView implements OnInit, OnDestroy {

  // ------------------------- DROPDOWN ASSETS FILTER --------------------------------
  public Assets: Asset[] = ASSETS;
  public assetCtrl: FormControl<Asset | null> = new FormControl(null);
  public AssetFilterCtrl: FormControl<string | null> = new FormControl('');
  public filteredAssets: ReplaySubject<Asset[]> = new ReplaySubject<Asset[]>(1);

    // ------------------------- DROPDOWN ASSETS TYPE FILTER --------------------------------
  public AssetsType: AssetType[] = ASSETSTYPE;
  public assetTypeCtrl: FormControl<AssetType | null> = new FormControl(null);
  public AssetTypeFilterCtrl: FormControl<string | null> = new FormControl('');
  public filteredAssetsType: ReplaySubject<AssetType[]> = new ReplaySubject<AssetType[]>(1);


   // ------------------------- DROPDOWN PROJECT FILTER --------------------------------
  public Projects: Asset[] = PROJECTS;
  public projectCtrl: FormControl<Project | null> = new FormControl(null);
  public ProjectFilterCtrl: FormControl<string | null> = new FormControl('');
  public filteredProjects: ReplaySubject<Project[]> = new ReplaySubject<Project[]>(1);

  public Operators: Operator[] = OPERATORS;
public operatorCtrl: FormControl<Operator | null> = new FormControl(null);
public OperatorFilterCtrl: FormControl<string | null> = new FormControl('');
public filteredOperators: ReplaySubject<Operator[]> = new ReplaySubject<Operator[]>(1);





  protected _onDestroy = new Subject<void>();

ngOnInit(): void {


  // Initial asset list
  this.filteredAssets.next(this.Assets.slice());
  // Search filter subscription
  this.AssetFilterCtrl.valueChanges
    .pipe(takeUntil(this._onDestroy))
    .subscribe(() => this.filterAssets());
  // Selected asset subscription
  this.assetCtrl.valueChanges
    .pipe(takeUntil(this._onDestroy))
    .subscribe(selectedAsset => {
      console.log('Selected asset:', selectedAsset);
      });
  // Set default asset **after subscription**
 const defaultAsset = this.Assets.find(a => a.id === '1'); // Fuel truck
this.assetCtrl.setValue(defaultAsset || null);





//Dropdown Assets Type filter

  // Initial asset type list
  this.filteredAssetsType.next(this.AssetsType.slice());

  // Search filter subscription
  this.AssetTypeFilterCtrl.valueChanges
    .pipe(takeUntil(this._onDestroy))
    .subscribe(() => this.filterAssetsType());

  // Selected asset subscription
  this.assetTypeCtrl.valueChanges
    .pipe(takeUntil(this._onDestroy))
    .subscribe(selectedAssetType => {
      console.log('Selected assetType:', selectedAssetType);

      });

  // Set default asset **after subscription**
 const defaultAssetType = this.AssetsType.find(a => a.id === '5'); // Fuel truck
this.assetTypeCtrl.setValue(defaultAssetType || null);


//Dropdown Projects filter
  // Initial Project list
  this.filteredProjects.next(this.Projects.slice());
  // Search filter subscription
  this.ProjectFilterCtrl.valueChanges
    .pipe(takeUntil(this._onDestroy))
    .subscribe(() => this.filterProjects());
  // Selected operator subscription
  this.projectCtrl.valueChanges

    .pipe(takeUntil(this._onDestroy))
    .subscribe(selectedProject => {
      console.log('Selected Project:', selectedProject);
    });

 // Set default asset **after subscription**
 const defaultProject = this.Projects.find(a => a.id === '5'); // Fuel truck
this.projectCtrl.setValue(defaultProject || null);


 // Initial operator list
  this.filteredOperators.next(this.Operators.slice());

  // Search filter subscription
  this.OperatorFilterCtrl.valueChanges
    .pipe(takeUntil(this._onDestroy))
    .subscribe(() => this.filterOperators());

  // Selected operator subscription
  this.operatorCtrl.valueChanges
    .pipe(takeUntil(this._onDestroy))
    .subscribe(selectedOperator => {
      console.log('Selected operator:', selectedOperator);
    });

  // Set default operator
  const defaultOperator = this.Operators.find(o => o.id === '1');
  this.operatorCtrl.setValue(defaultOperator || null);




}













ngOnDestroy(): void {
      this._onDestroy.next();
      this._onDestroy.complete();
    }




  protected filterAssets(): void {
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


  protected filterAssetsType(): void {
    if (!this.AssetsType) return;
    let search = this.AssetTypeFilterCtrl.value;
    if (!search) {
      this.filteredAssetsType.next(this.AssetsType.slice());
      return;
    } else {
      search = search.toLowerCase();
    }
    this.filteredAssetsType.next(
      this.AssetsType.filter(assetType => assetType.name.toLowerCase().includes(search!))
    );
  }


  protected filterProjects(): void {
    if (!this.Projects) return;
    let search = this.ProjectFilterCtrl.value;
    if (!search) {
      this.filteredProjects.next(this.Projects.slice());
      return;
    } else {
      search = search.toLowerCase();
    }
    this.filteredProjects.next(
      this.Projects.filter(project => project.name.toLowerCase().includes(search!))
    );
  }


  protected filterOperators(): void {
  if (!this.Operators) return;

  let search = this.OperatorFilterCtrl.value;
  if (!search) {
    this.filteredOperators.next(this.Operators.slice());
    return;
  } else {
    search = search.toLowerCase();
  }

  this.filteredOperators.next(
    this.Operators.filter(operator => operator.name.toLowerCase().includes(search!))
  );
}



}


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


interface AssetType {
  id: string;
  name: string;
}

const ASSETSTYPE: AssetType[] = [
  { id: '1', name: 'Heavy Machinery' },
  { id: '2', name: 'Earth Movers' },
  { id: '3', name: 'Lifting Equipment' },
  { id: '4', name: 'Transportation Vehicle' },
  { id: '5', name: 'Rig' }
];





interface Project {
  id: string;
  name: string;
}

const PROJECTS: Project[] =[
  { id: '1', name: 'Project TS400' },
  { id: '2', name: 'Project TS401' },
  { id: '3', name: 'Project TS402' },
  { id: '4', name: 'Project TS403' },
  { id: '5', name: 'Project TS404' }
];


interface Operator {
  id: string;
  name: string;
}

const OPERATORS: Operator[] = [
  { id: '1', name: 'John Doe' },
  { id: '2', name: 'Michael Smith' },
  { id: '3', name: 'David Johnson' },
  { id: '4', name: 'Robert Wilson' },
  { id: '5', name: 'Daniel Clark' }
];
