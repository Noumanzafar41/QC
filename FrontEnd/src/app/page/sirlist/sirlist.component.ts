import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { Router } from "@angular/router";
import { SampleInspectionRequestSirComponent } from "../sample-inspection-request-sir/sample-inspection-request-sir.component";

@Component({
  selector: "app-sirlist",
  templateUrl: "./sirlist.component.html",
  styleUrls: ["./sirlist.component.css"],
})
export class SirlistComponent implements OnInit {
  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) {}


  sirList = [
  {
    sirNo: 'SIR-001',
    igpNo: 'IGP-1001',
    bpCode: 'BP001',
    bpName: 'ABC Pharma',
    status: 'Submitted'
  },
  {
    sirNo: 'SIR-002',
    igpNo: 'IGP-1002',
    bpCode: 'BP002',
    bpName: 'XYZ Chemicals',
    status: 'Approved'
  }
];

ngOnInit(): void {
  // optional initialization logic
}
  // ================= FORM =================

  createNewSIR(): void {
    console.log("New SIR clicked");

    // Navigate to page
    this.router.navigate(["/page/sample-inspection-request-sir"]);
  }

  print(row: any): void {
    console.log("Print clicked for row:", row);
    // Add print logic here
  }


  columns = [
  { key: 'sirNo', label: 'SIR NO', visible: true },
  { key: 'igpNo', label: 'IGP NO', visible: true },
  { key: 'bpCode', label: 'BP Code', visible: true },
  { key: 'bpName', label: 'BP Name', visible: true },
  { key: 'status', label: 'Status', visible: true },
  { key: 'print', label: 'Print', visible: true }
];

showColumnPanel = false;

toggleColumnPanel() {
  this.showColumnPanel = !this.showColumnPanel;
}
}
