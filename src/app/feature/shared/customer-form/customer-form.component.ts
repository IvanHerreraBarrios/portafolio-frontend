import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './customer-form.component.html',
  styleUrl: './customer-form.component.css',
})
export class CustomerFormComponent {

  @Input() form!: FormGroup;
  @Input() mode: 'register' | 'edit' = 'register';
  @Input() changePassword = false;
  @Input() getErrorsForm!: (field: string) => string;
  @Input() submitting = false;

  @Output() submitForm = new EventEmitter<void>();
  @Output() togglePassword = new EventEmitter<void>();

  showPassword = false;

  onSubmit(): void {
    this.submitForm.emit();
  }

  onTogglePassword(): void {
    this.showPassword = false; // reset visual
    this.togglePassword.emit();
  }

  toggleShowPassword(): void {
    this.showPassword = !this.showPassword;
  }
}
