import { Component } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {AuthService} from "../../../../Core/services/auth.service";

@Component({
  selector: 'app-forgot-password',
  standalone: false,
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css',
})
export class ForgotPasswordComponent {
  form: FormGroup;
  message: string = '';
  error: string = '';
  loading: boolean = false; // spinner

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit() {
    this.message = '';
    this.error = '';
    if (!this.form.valid) return;

    this.loading = true; // show spinner
    this.authService.forgotPassword(this.form.value.email.toLowerCase()).subscribe({
      next: res => {
        this.message = res?.message || 'Operation successful';
        this.loading = false;
      },
      error: err => {
        console.error('Full error:', err);

        if (typeof err.error === 'string') {
          this.error = err.error;
        } else if (err.error?.message) {
          this.error = err.error.message;
        } else {
          this.error = 'Could not send email.';
        }

        this.loading = false;
      }
    });
  }
}
