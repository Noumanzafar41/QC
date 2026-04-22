import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-sample-inspection-request-sir',
  templateUrl: './sample-inspection-request-sir.component.html',
  styleUrls: ['./sample-inspection-request-sir.component.css']
})
export class SampleInspectionRequestSirComponent implements OnInit {

  constructor(private fb: FormBuilder) {}

  // ================= TABLE =================
  sirList: any[] = [];

  // ================= FORM =================
  sirForm!: FormGroup;

  // ================= ROWS =================
  rows: any[] = [{ item: '', qty: '', uom: '' }];

  // ================= MODAL =================
  isSearchModalOpen: boolean = false;
  activeField: string = '';

  // ================= INIT =================
  ngOnInit(): void {
    this.initForm();
    this.loadData();
  }

  // ================= DATA =================
  loadData(): void {
    this.sirList = [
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
      },
      {
        sirNo: 'SIR-003',
        igpNo: 'IGP-1003',
        bpCode: 'BP003',
        bpName: 'MedLife Ltd',
        status: 'Rejected'
      }
    ];
  }

  onSearch(): void {
    this.loadData();
  }

  // ================= FORM =================
  initForm(): void {
    this.sirForm = this.fb.group({
      igpNo: [''],
      bpCode: [''],
      bpName: [''],
      receivingDateTime: [''],
      receivingTime: [''],
      documentDate: [''],
      revNo: [''],
      revDate: [''],
      documentNumber: ['System Generated'],
      lotBatchNo: [''],
      manufacturingDate: [''],
      expiryDate: [''],
      sealIntact: [''],
      pestInfection: [''],
      requestNumber: [''],
      submittedBy: ['']
    });
  }

  // ================= ROW =================
  addRow(): void {
    this.rows.push({ item: '', qty: '', uom: '' });
  }

  deleteRow(index: number): void {
    if (this.rows.length > 1) {
      this.rows.splice(index, 1);
    }
  }

  // ================= MODAL =================
  openSearchModal(field: string): void {
    this.activeField = field;
    this.isSearchModalOpen = true;
  }

  closeSearchModal(): void {
    this.isSearchModalOpen = false;
  }

  // ================= PRINT =================
  print(row: any): void {
    console.log('Print SIR:', row);
    window.print();
  }

  // ================= SUBMIT =================
  submit(): void {
    console.log('FORM DATA:', this.sirForm.value);
    console.log('TABLE DATA:', this.rows);
  }


  createNewSIR(): void {
  console.log('New SIR clicked');

  // Reset form (if using reactive form)
  if (this.sirForm) {
    this.sirForm.reset({
      documentNumber: 'System Generated'
    });
  }
}

}