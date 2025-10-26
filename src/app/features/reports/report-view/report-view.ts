import { Component, AfterViewInit, ViewChild, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from '@coreui/angular';
// import * as XLSX from 'xlsx';
import * as XLSX from 'xlsx-js-style';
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
  selector: 'app-report-view',
  imports: [ButtonModule, ReactiveFormsModule,FormsModule,MatSelectModule,
    NgxMatSelectSearchModule,  CommonModule ,MatFormFieldModule,
    MatInputModule,
    MatTimepickerModule,
    MatDatepickerModule
  ],
  templateUrl: './report-view.html',
  styleUrl: './report-view.scss',
   providers: [provideNativeDateAdapter()],
 
  changeDetection: ChangeDetectionStrategy.OnPush,
})



export class ReportView implements OnInit, OnDestroy {

  // value!: Date;
  // ------------------------- DATE & TIME CONTROLS -------------------------
  public fromDate: FormControl<Date | null> = new FormControl<Date | null>(null);
  public toDate: FormControl<Date | null> = new FormControl<Date | null>(null);
  public fromTime: FormControl<Date | null> = new FormControl<Date | null>(null);
  public toTime: FormControl<Date | null> = new FormControl<Date | null>(null);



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

  


  protected _onDestroy = new Subject<void>();


 ngOnInit(): void {

  //Dropdown Assets filter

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
 const defaultAsset = this.Assets.find(a => a.id === '1'); 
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



    // Your full JSON data
 reportData = [
  {
    "id": 1,
    "projectId": "P1001",
    "projectName": "Project Alpha",
    "assetsType": "Rig",
    "operator": "Operator A",
    "location": "New York",
    "workingStatus": "Active",
    "pileId": "P-001",
    "pileName": 'Sector A-Pile1',
    "pileStartDateTime": "2025-10-15 08:00:00",
    "pileEndDateTime": "2025-10-18 14:00:00",
    "timeMetrics": {
      "idleTime": { "value": "02:15:00", "unit": "HH:mm:ss" },
      "utilizedTime": { "value": "05:45:00", "unit": "HH:mm:ss" },
      "actualDrillingTime": { "value": "03:30:00", "unit": "HH:mm:ss" },
      "otherWorkingTime": { "value": "02:15:00", "unit": "HH:mm:ss" },
      "penetrationTime": { "value": "00:45:00", "unit": "HH:mm:ss" },
      "drillingTimePerPile": { "value": "00:21:00", "unit": "HH:mm:ss" },
      "hourMeterUsageTime": { "value": "08:00:00", "unit": "HH:mm:ss" }
    },
    "pileMetrics": {
      "pilingDepth": { "value": 30.5, "unit": "meters" },
      "generatedTorque": { "value": 4500, "unit": "kNm" },
      "inclinationOfPile": { "value": 1.5, "unit": "degrees" },
      "penetrationRate": { "value": 0.68, "unit": "m/min" },
      "drillBitDiameter": { "value": 1.2, "unit": "meters" }
    },
    "fuelMetrics": {
      "fuelConsumptionPerPile": { "value": 12.5, "unit": "liters" }
    },
     "latitude": 40.7128,
    "longitude": -74.0060,
    "projectStartDate": "2025-01-15",
    "projectEndDate": "2025-12-15"
  },
  {
    "id": 2,
    "projectId": "P1002",
    "projectName": "Project Beta",
    "assetsType": "Rig",
    "operator": "Operator B",
    "location": "Los Angeles",
    "workingStatus": "Active",
    "pileId": "P-002",
    "pileName": 'Sector A-Pile2',
    "pileStartDateTime": "2025-10-20 10:00:00",
    "pileEndDateTime": "2025-10-22 16:00:00",
    "timeMetrics": {
      "idleTime": { "value": "01:45:00", "unit": "HH:mm:ss" },
      "utilizedTime": { "value": "06:15:00", "unit": "HH:mm:ss" },
      "actualDrillingTime": { "value": "04:00:00", "unit": "HH:mm:ss" },
      "otherWorkingTime": { "value": "02:15:00", "unit": "HH:mm:ss" },
      "penetrationTime": { "value": "00:50:00", "unit": "HH:mm:ss" },
      "drillingTimePerPile": { "value": "00:24:00", "unit": "HH:mm:ss" },
      "hourMeterUsageTime": { "value": "08:30:00", "unit": "HH:mm:ss" }
    },
    "pileMetrics": {
      "pilingDepth": { "value": 32.0, "unit": "meters" },
      "generatedTorque": { "value": 4700, "unit": "kNm" },
      "inclinationOfPile": { "value": 1.8, "unit": "degrees" },
      "penetrationRate": { "value": 0.71, "unit": "m/min" },
      "drillBitDiameter": { "value": 1.3, "unit": "meters" },
    },
    "fuelMetrics": {
      "fuelConsumptionPerPile": { "value": 13.2, "unit": "liters" }
    },
     "latitude": 34.0522,
    "longitude": -118.2437,
    "projectStartDate": "2025-02-01",
    "projectEndDate": "2025-11-30"
  },
  {
    "id": 3,
    "projectId": "P1003",
    "projectName": "Project Gamma",
    "assetsType": "Rig",
    "operator": "Operator C",
    "location": "Chicago",
    "workingStatus": "Active",
    "pileId": "P-003",
    "pileName": 'Sector A-Pile3',
    "pileStartDateTime": "2025-10-22 14:00:00",
    "pileEndDateTime": "2025-10-24 16:00:00",
    "timeMetrics": {
      "idleTime": { "value": "02:00:00", "unit": "HH:mm:ss" },
      "utilizedTime": { "value": "06:15:00", "unit": "HH:mm:ss" },
      "actualDrillingTime": { "value": "03:45:00", "unit": "HH:mm:ss" },
      "otherWorkingTime": { "value": "02:30:00", "unit": "HH:mm:ss" },
      "penetrationTime": { "value": "00:50:00", "unit": "HH:mm:ss" },
      "drillingTimePerPile": { "value": "00:22:00", "unit": "HH:mm:ss" },
      "hourMeterUsageTime": { "value": "08:15:00", "unit": "HH:mm:ss" }
    },
    "pileMetrics": {
      "pilingDepth": { "value": 31.0, "unit": "meters" },
      "generatedTorque": { "value": 4600, "unit": "kNm" },
      "inclinationOfPile": { "value": 1.6, "unit": "degrees" },
      "penetrationRate": { "value": 0.70, "unit": "m/min" },
      "drillBitDiameter": { "value": 1.25, "unit": "meters" }
    },
    "fuelMetrics": {
      "fuelConsumptionPerPile": { "value": 12.8, "unit": "liters" }
    },
    "latitude": 41.8781,
    "longitude": -87.6298,
    "projectStartDate": "2025-03-01",
    "projectEndDate": "2025-12-01"
    
  },

  {
  "id": 6,
  "projectId": "P1006",
  "projectName": "Project Zeta",
  "assetsType": "Rig",
  "operator": "Operator F",
  "location": "Miami",
  "workingStatus": "Active",
  "pileId": "P-006",
    "pileName": 'Sector A-Pile4',
    "pileStartDateTime": "2025-10-24 20:00:00",
    "pileEndDateTime": "2025-10-26 24:00:00",
  "timeMetrics": {
    "idleTime": { "value": "02:20:00", "unit": "HH:mm:ss" },
    "utilizedTime": { "value": "06:10:00", "unit": "HH:mm:ss" },
    "actualDrillingTime": { "value": "04:00:00", "unit": "HH:mm:ss" },
    "otherWorkingTime": { "value": "02:10:00", "unit": "HH:mm:ss" },
    "penetrationTime": { "value": "00:55:00", "unit": "HH:mm:ss" },
    "drillingTimePerPile": { "value": "00:25:00", "unit": "HH:mm:ss" },
    "hourMeterUsageTime": { "value": "08:30:00", "unit": "HH:mm:ss" }
  },
  "pileMetrics": {
    "pilingDepth": { "value": 35.0, "unit": "meters" },
    "generatedTorque": { "value": 5000, "unit": "kNm" },
    "inclinationOfPile": { "value": 2.0, "unit": "degrees" },
    "penetrationRate": { "value": 0.74, "unit": "m/min" },
    "drillBitDiameter": { "value": 1.45, "unit": "meters" }
  },
  "fuelMetrics": {
    "fuelConsumptionPerPile": { "value": 14.0, "unit": "liters" }
  },
   "latitude": 25.7617,
  "longitude": -80.1918,
  "projectStartDate": "2025-06-01",
  "projectEndDate": "2025-12-31"
},

  {
    "id": 5,
    "projectId": "P1005",
    "projectName": "Project Epsilon",
    "assetsType": "Rig",
    "operator": "Operator E",
    "location": "San Francisco",
    "workingStatus": "Active",
    "pileId": "P-005",
    "pileName": 'Sector A-Pile5',
    "pileStartDateTime": "2025-10-26 22:00:00",
    "pileEndDateTime": "2025-10-28 24:00:00",
    "timeMetrics": {
      "idleTime": { "value": "02:05:00", "unit": "HH:mm:ss" },
      "utilizedTime": { "value": "06:10:00", "unit": "HH:mm:ss" },
      "actualDrillingTime": { "value": "03:55:00", "unit": "HH:mm:ss" },
      "otherWorkingTime": { "value": "02:15:00", "unit": "HH:mm:ss" },
      "penetrationTime": { "value": "00:50:00", "unit": "HH:mm:ss" },
      "drillingTimePerPile": { "value": "00:24:00", "unit": "HH:mm:ss" },
      "hourMeterUsageTime": { "value": "08:15:00", "unit": "HH:mm:ss" }
    },
    "pileMetrics": {
      "pilingDepth": { "value": 34.0, "unit": "meters" },
      "generatedTorque": { "value": 4900, "unit": "kNm" },
      "inclinationOfPile": { "value": 1.9, "unit": "degrees" },
      "penetrationRate": { "value": 0.73, "unit": "m/min" },
      "drillBitDiameter": { "value": 1.4, "unit": "meters" }
    },
    "fuelMetrics": {
      "fuelConsumptionPerPile": { "value": 13.8, "unit": "liters" }
    },
    "latitude": 37.7749,
    "longitude": -122.4194,
    "projectStartDate": "2025-05-01",
    "projectEndDate": "2025-12-31"
  }
];


  // Method to handle button click
onButtonClick() {
  console.log('Download button clicked!');
  alert('Downloading report...');

  // Flatten nested JSON for Excel
  const flattenedData = this.reportData.map(item => this.flattenObject(item));

  // Create worksheet
  const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(flattenedData);

  // Set header styles (light black background with white bold text)
  const headerKeys = Object.keys(flattenedData[0]);
  headerKeys.forEach((key, idx) => {
    const cellRef = XLSX.utils.encode_cell({ c: idx, r: 0 }); // First row (header)
    if (worksheet[cellRef]) {
      worksheet[cellRef].s = {
        fill: {
          patternType: 'solid',
          fgColor: { rgb: '333333' } // Dark gray background
        },
        font: {
          bold: true,
          color: { rgb: 'FFFFFF' } // White font
        },
        alignment: {
          horizontal: 'center',
          vertical: 'center'
        }
      };
    }
  });

  // Set column widths for better readability
  const cols = headerKeys.map(key => ({
    wch: Math.max(key.length + 2, 18) // Minimum width 18 or header length + 2
  }));
  worksheet['!cols'] = cols;

  // Create workbook
  const workbook: XLSX.WorkBook = { Sheets: { 'Report': worksheet }, SheetNames: ['Report'] };

  // Write workbook
  const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });

  // Save file
  this.saveAsExcelFile(excelBuffer, 'PilingReport');
}


// Flatten nested JSON dynamically (unchanged)
flattenObject(obj: any, parentKey = '', result: any = {}) {
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const propName = parentKey ? `${parentKey}_${key}` : key;

      if (
        typeof obj[key] === 'object' &&
        obj[key] !== null &&
        !Array.isArray(obj[key])
      ) {
        // Check if object has 'value' and 'unit' keys
        if ('value' in obj[key] && 'unit' in obj[key]) {
          result[propName] = `${obj[key].value} ${obj[key].unit}`;
        } else {
          // Recursive flatten
          this.flattenObject(obj[key], propName, result);
        }
      } else {
        // Primitive value
        result[propName] = obj[key] !== undefined && obj[key] !== null ? obj[key] : '';
      }
    }
  }
  return result;
}


// Save as Excel
saveAsExcelFile(buffer: any, fileName: string) {
  const data: Blob = new Blob([buffer], { type: 'application/octet-stream' });
  saveAs(data, `${fileName}.xlsx`);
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







