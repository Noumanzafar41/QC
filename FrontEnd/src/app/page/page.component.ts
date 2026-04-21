import { Component } from '@angular/core';


@Component({
  selector: 'app-page',
  templateUrl: './page.component.html',
  styleUrls: ['./page.component.css']
})
export class PageComponent {

  actions = [
    { iconClass: 'ft-briefcase', text: 'Procurement Module' },
    { iconClass: 'ft-layers', text: 'Production - QC Module' },
    { iconClass: 'ft-trending-up', text: 'Sales - QC Module' },
  ];

}
