import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { NgbDropdownModule } from "@ng-bootstrap/ng-bootstrap";
import { SharedModule } from "../shared/shared.module";
import { ChartistModule } from 'ng-chartist'; // ✅ ADD THIS
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { PageRoutingModule } from "./page-routing.module";

import { PageComponent } from "./page.component";
import { SampleInspectionRequestSirComponent } from "./sample-inspection-request-sir/sample-inspection-request-sir.component";
import { IncommingInspectionFormComponent } from "./incomming-inspection-form/incomming-inspection-form.component";
import { PreformOnlineInspectionFormComponent } from "./preform-online-inspection-form/preform-online-inspection-form.component";
import { SirlistComponent } from './sirlist/sirlist.component';

@NgModule({
  imports: [
    CommonModule,
    PageRoutingModule,
    NgbDropdownModule,
    SharedModule,
    ChartistModule,
    FormsModule,
    ReactiveFormsModule
  ],
  declarations: [
    PageComponent,
    SampleInspectionRequestSirComponent,
    IncommingInspectionFormComponent,
    PreformOnlineInspectionFormComponent,
    SirlistComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class PageModule { }