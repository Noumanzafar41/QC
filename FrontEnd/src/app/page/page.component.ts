import { Component } from '@angular/core';
import { ChartType } from 'ng-chartist';

@Component({
  selector: 'app-page',
  templateUrl: './page.component.html',
  styleUrls: ['./page.component.css']
})
export class PageComponent {

  // Bar Chart Data
  public barChartType: ChartType = 'Bar';
  public barChartData = {
    labels: ['Sport', 'Music', 'Travel', 'News'],
    series: [[48, 9, 26, 17]]
  };
  public barChartOptions = {
    axisX: { showGrid: false },
    height: 250
  };

  // Donut Chart Data
  public donutChartType: ChartType = 'Pie';
  public donutChartData = {
    series: [23, 28, 35, 14],
    labels: ['Started', 'Done', 'Remaining', 'In Progress']
  };
  public donutChartOptions = {
    donut: true,
    donutWidth: 40,
    startAngle: 270,
    showLabel: false,
    height: 250
  };

  actions = [
    { iconClass: 'ft-briefcase', text: 'Procurement Module' },
    { iconClass: 'ft-layers', text: 'Production - QC Module' },
    { iconClass: 'ft-trending-up', text: 'Sales - QC Module' },
  ];

}
