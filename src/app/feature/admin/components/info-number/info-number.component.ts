import {Component, OnInit} from '@angular/core';
import {ControlContainer, FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'app-info-number',
    templateUrl: './info-number.component.html',
    styleUrl: './info-number.component.css',
    standalone: false
})
export class InfoNumberComponent implements OnInit {

   public infoNumberForm!: FormGroup;

   constructor(private controlContainer: ControlContainer) {
   }
    ngOnInit(): void {
        this.infoNumberForm = this.controlContainer.control as FormGroup;
        this.infoNumberForm = this.infoNumberForm.get('infoNumberForm') as FormGroup;
    }

  getErrorsForm(field: string): string {
    const control = this.infoNumberForm.get(field);

    if (!control || !control.touched) return '';

    if (control.hasError('required')) {
      return 'This field is required.';
    }

    return '';
  }

}
