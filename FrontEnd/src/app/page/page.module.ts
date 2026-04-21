import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { NgbDropdownModule } from "@ng-bootstrap/ng-bootstrap";
import { SharedModule } from "../shared/shared.module";
import { ChartistModule } from 'ng-chartist';   // ✅ ADD THIS

import { PageRoutingModule } from "./page-routing.module";

import { PageComponent } from "./page.component";
import { SampleInspectionRequestSirComponent } from "./sample-inspection-request-sir/sample-inspection-request-sir.component";
import { IncommingInspectionFormComponent } from "./incomming-inspection-form/incomming-inspection-form.component";
import { PreformOnlineInspectionFormComponent } from "./preform-online-inspection-form/preform-online-inspection-form.component";

@NgModule({
  imports: [
    CommonModule,
    PageRoutingModule,
    NgbDropdownModule,
    SharedModule,
    ChartistModule   // ✅ IMPORTANT
  ],
  declarations: [
    PageComponent,
    SampleInspectionRequestSirComponent,
    IncommingInspectionFormComponent,
    PreformOnlineInspectionFormComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class PageModule { }