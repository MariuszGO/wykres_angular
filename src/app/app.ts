import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { dane } from './data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NgxChartsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  dane1 = dane;
  view: [number, number] = [700, 300];
  colorScheme = 'vivid'; 
  legend = true;
  animations = true;
  xAxis = true;
  yAxis = true;
  showYAxisLabel = true;
  showXAxisLabel = true;
  xAxisLabel = 'Rok';
  yAxisLabel = 'Ilość ludności';
  timeline = true;
 
  onSelect(data: any): void {
    console.log('Item clicked', data);
  }

  onActivate(data: any): void {
    console.log('Activate', data);
  }

  onDeactivate(data: any): void {
    console.log('Deactivate', data);
  }
}
