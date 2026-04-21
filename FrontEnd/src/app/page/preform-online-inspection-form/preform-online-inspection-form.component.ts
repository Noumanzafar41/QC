import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-preform-online-inspection-form',
  templateUrl: './preform-online-inspection-form.component.html',
  styleUrls: ['./preform-online-inspection-form.component.css']
})
export class PreformOnlineInspectionFormComponent implements OnInit {
  activeTab = 'inspectionEntry';

      // ================= FORM =================
      poiForm!: FormGroup;
    
      constructor(private fb: FormBuilder) {}
    
  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.poiForm = this.fb.group({
    });
  }

  setActiveTab(tab: 'inspectionEntry' | 'parameter'): void {
    this.activeTab = tab;
  }

  isActiveTab(tab: 'inspectionEntry' | 'parameter'): boolean {
    return this.activeTab === tab;
  }
}
