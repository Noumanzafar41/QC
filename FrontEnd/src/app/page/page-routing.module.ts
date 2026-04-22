import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PageComponent } from './page.component';
import { SampleInspectionRequestSirComponent } from './sample-inspection-request-sir/sample-inspection-request-sir.component';
import { IncommingInspectionFormComponent } from './incomming-inspection-form/incomming-inspection-form.component';
import { PreformOnlineInspectionFormComponent } from './preform-online-inspection-form/preform-online-inspection-form.component';
import { SirlistComponent } from './sirlist/sirlist.component';

const routes: Routes = [
  {
    path: '',
    component: PageComponent,
    data: {
      title: 'Quality Control Forms'
    }
  },
  
  {
    path: 'sirlist',
    component: SirlistComponent,
    data: {
      title: 'List of SIR'
    }
  },

  {
    path: 'sample-inspection-request-sir',
    component: SampleInspectionRequestSirComponent,
    data: {
      title: 'Sample Inspection Request SIR'
    }
  },
  {
    path: 'incomming-inspection-form',
    component: IncommingInspectionFormComponent,
    data: {
      title: 'Incomming Inspection Form'
    }
  },
  {
    path: 'preform-online-inspection-form',
    component: PreformOnlineInspectionFormComponent,
    data: {
      title: 'Preform Online Inspection Form'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PageRoutingModule { }
