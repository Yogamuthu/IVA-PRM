import { Component, Inject, PLATFORM_ID, OnDestroy, OnInit } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { FormsModule } from '@angular/forms';
import { NgChartsModule } from 'ng2-charts';
import {
  Chart, BarController, BarElement, CategoryScale, LinearScale,
  Title, Tooltip, Legend, DoughnutController, ArcElement, ChartOptions
} from 'chart.js';
import { interval, Subscription } from 'rxjs';



// Chart registration
Chart.register(
  BarController,
  DoughnutController,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
);

@Component({
  selector: 'app-dashboard-view',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatDividerModule,
    MatButtonToggleModule,
    FormsModule,
    NgChartsModule
  ],
   templateUrl: './dashboard-view.html',
  styleUrls: ['./dashboard-view.scss']

})
export class DashboardView implements OnInit, OnDestroy {
  isBrowser = false;

  // --- 1. OVERVIEW DATA (from user's first design) ---
  totalPiles = 125;
  activeRigs = { active: 3, total: 5 };
  totalFuel = 500;
  utilization = 78;

  // Note: The status and alert arrays from the first design are excluded
  // as the Live Metrics section covers real-time status more effectively.


  // --- 2. LIVE VIEW DATA (from previous implementation) ---
  header = {
    rigId: 'A215TH1',
    pileId: 'MjPil1452',
    operator: 'OPE4528U',
    status: 'drilling', // 'drilling' | 'idle' | 'stopped'
    startTime: new Date()
  };


  elapsedDisplay: string = '00:00:00';
  private elapsedTimerSub?: Subscription;

  liveMetrics = [
    { key: 'depth', label: 'Piling Depth', value: '0.0', unit: 'm' },
    { key: 'torque', label: 'Generated Torque', value: '0', unit: 'Nm' },
    { key: 'fuel', label: 'Fuel Level', value: '100', unit: '%' },
    { key: 'inclination', label: 'Inclination', value: '0.0', unit: '°' },
    { key: 'penetration', label: 'Penetration Time', value: '00:00', unit: 'mm:ss' },
    { key: 'hourmeter', label: 'Hour Meter', value: '0', unit: 'hrs' },
    { key: 'idle', label: 'Total Idle Time', value: '00:00:00', unit: 'hh:mm:ss' },
    { key: 'utilized', label: 'Total Utilized Time', value: '00:00:00', unit: 'hh:mm:ss' }
  ];

  // Charts toggle
  chartMode: 'bar' | 'doughnut' = 'bar';

  // Bar chart
  barChartLabels: string[] = ['Penetration', 'HourMeter', 'Idle', 'Utilized'];
  barChartDatasets = [
    { data: [0, 0, 0, 0], label: 'Minutes' }
  ];
  barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: { ticks: { autoSkip: false } },
      y: { beginAtZero: true }
    }
  };

  // Doughnut chart (FIXED TYPING)
  doughnutChartLabels: string[] = ['Penetration', 'HourMeter', 'Idle', 'Utilized'];
  doughnutChartData: number[] = [0, 0, 0, 0];
  doughnutChartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom' } }
  };

  private simSub?: Subscription;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit() {
    if (this.isBrowser) {
      this.startElapsedTimer();
      this.startSimulation();
    }
  }

  ngOnDestroy() {
    this.stopSimulation();
    this.stopElapsedTimer();
  }

  // ---------- ELAPSED TIMER ----------
  private startElapsedTimer() {
    this.stopElapsedTimer();
    this.elapsedTimerSub = interval(1000).subscribe(() => {
      const diff = Math.floor((Date.now() - this.header.startTime.getTime()) / 1000);
      this.elapsedDisplay = this.formatHMS(diff);
    });
  }
  private stopElapsedTimer() {
    this.elapsedTimerSub?.unsubscribe();
  }
  private formatHMS(totalSec: number) {
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `${this.pad(h)}:${this.pad(m)}:${this.pad(s)}`;
  }
  private pad(n: number) { return n.toString().padStart(2, '0'); }

  // ---------- SIMULATION (Continuous data stream update) ----------
  startSimulation() {
    this.simSub = interval(2000).subscribe(() => {
      // Get current values for time metrics in minutes
      const currentPenetrationMin = this.doughnutChartData[0] || 0;
      const currentHourMeterMin = this.doughnutChartData[1] || 0;
      const currentIdleMin = this.doughnutChartData[2] || 0;
      const currentUtilizedMin = this.doughnutChartData[3] || 0;

      // Simulated increments
      const penetrationSec = Math.round(currentPenetrationMin * 60 + 10 * Math.random());
      // Hour meter tracks total machine time (in minutes for chart scaling)
      const hourMeterMin = Math.round(currentHourMeterMin + Math.random() * 0.5);
      const idleMin = Math.round(currentIdleMin + Math.random() * 2);
      const utilizedMin = Math.round(currentUtilizedMin + Math.random() * 3);

      // Simulation for other metrics
      const newDepth = +(parseFloat(this.getMetric('depth')) + (Math.random() * 0.1)).toFixed(2);
      const newTorque = Math.round(2000 + Math.random() * 1800);
      const newFuel = Math.max(0, Math.round(parseFloat(this.getMetric('fuel')) - Math.random() * 0.3));
      const newIncl = +(1 + Math.random() * 3).toFixed(2);

      // Push updates to live metrics display
      this.setMetric('depth', newDepth.toString());
      this.setMetric('torque', newTorque.toString());
      this.setMetric('fuel', newFuel.toString());
      this.setMetric('inclination', newIncl.toString());

      // Time formatting and pushing
      this.setMetric('penetration', this.formatMMSS(penetrationSec));
      this.setMetric('hourmeter', (hourMeterMin / 60).toFixed(2)); // Display in hours
      this.setMetric('idle', this.formatHMS(idleMin * 60));
      this.setMetric('utilized', this.formatHMS(utilizedMin * 60));

      // Update chart data in minutes
      const newPenetrationMin = Math.round(penetrationSec / 60);
      const newHourMeterMin = hourMeterMin;
      const newIdleMin = idleMin;
      const newUtilizedMin = utilizedMin;

      this.barChartDatasets[0].data = [
        newPenetrationMin,
        newHourMeterMin,
        newIdleMin,
        newUtilizedMin
      ];

      this.doughnutChartData = [
        newPenetrationMin,
        newHourMeterMin,
        newIdleMin,
        newUtilizedMin
      ];

      // Force chart update
      this.barChartDatasets = [...this.barChartDatasets];
      this.doughnutChartData = [...this.doughnutChartData];
    });
  }

  stopSimulation() {
    this.simSub?.unsubscribe();
  }

  // ---------- Metric helpers ----------
  private getMetric(key: string): string {
    const m = this.liveMetrics.find(x => x.key === key);
    return m ? String(m.value) : '0';
  }
  private setMetric(key: string, value: string) {
    const m = this.liveMetrics.find(x => x.key === key);
    if (m) m.value = value;
  }

  private formatMMSS(sec: number) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${this.pad(m)}:${this.pad(s)}`;
  }
}
