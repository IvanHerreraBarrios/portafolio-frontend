import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {AuthService} from "../../../../Core/services/auth.service";
import {ActivatedRoute, Router} from "@angular/router";
import {strongPasswordValidator} from "../../../../Core/utils/strongPasswordValidator";

@Component({
  selector: 'app-reset-password',
  standalone: false,
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.css',
})
export class ResetPasswordComponent implements OnInit{
  form: FormGroup;
  token: string = '';
  message: string = '';
  error: string = '';
  loading: boolean = false; // spinner
  showPassword: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      password: ['', [Validators.required, strongPasswordValidator]]
    });
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.token = params['token'] || '';
      if (!this.token) this.error = 'Invalid token';
    });
  }



  toggleShowPassword(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    this.message = '';
    this.error = '';
    if (!this.form.valid || !this.token) return;

    this.loading = true;
    this.authService.resetPassword(this.token, this.form.value.password).subscribe({
      next: res => {
        this.message = res?.message || 'Operation successful';
        this.loading = false;
        setTimeout(() => this.router.navigate(['/auth/signIn']), 2000);
      },
      error: err => {
        console.error('Full Error:', err);

        if (typeof err.error === 'string') {
          this.error = err.error;
        } else if (err.error?.message) {
          this.error = err.error.message;
        } else {
          this.error = 'Error resetting the password.';
        }

        this.loading = false;
      }
    });
  }

}
