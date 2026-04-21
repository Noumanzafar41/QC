import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-sample-inspection-request-sir',
  templateUrl: './sample-inspection-request-sir.component.html',
  styleUrls: ['./sample-inspection-request-sir.component.css']
})
export class SampleInspectionRequestSirComponent implements OnInit {

  // ================= FORM =================
  sirForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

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

  // ================= TABLE ROWS =================
  rows: any[] = [
    { item: '', qty: '', uom: '' }
  ];

  addRow(): void {
    this.rows.push({
      item: '',
      qty: '',
      uom: ''
    });
  }

  deleteRow(index: number): void {
    if (this.rows.length > 1) {
      this.rows.splice(index, 1);
    }
  }

  // ================= MODAL =================
  isSearchModalOpen: boolean = false;
  activeField: string = '';

  openSearchModal(field: string): void {
    this.activeField = field;
    this.isSearchModalOpen = true;
  }

  closeSearchModal(): void {
    this.isSearchModalOpen = false;
  }

  // ================= OPTIONAL: SUBMIT =================
  submit(): void {
    console.log('FORM DATA:', this.sirForm.value);
    console.log('ROWS:', this.rows);
  }

}
