import { Component } from '@angular/core';
import {AppBaseComponent} from "../../../../Core/utils/AppBaseComponent";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Router} from "@angular/router";
import {AuthService} from "../../../../Core/services/auth.service";
import {CustomerRequest} from "../../../../Core/dto/request/CustomerRequest";
import {lastValueFrom} from "rxjs";
import Swal from "sweetalert2";
import {ErrorsForm} from "../../../../Core/enums/ErrorsForm";
import {strongPasswordValidator} from "../../../../Core/utils/strongPasswordValidator";

@Component({
    selector: 'app-register',
    templateUrl: './register.component.html',
    styleUrl: './register.component.css',
    standalone: false
})
export class RegisterComponent extends AppBaseComponent{
  public registerForm: FormGroup;
  public name: string = '';
  public registered = false;
  public loadingRegister = false;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private authService: AuthService
  ) {
    super();
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [
        Validators.required,
        Validators.pattern("^(?=.{1,64}@)[A-Za-z0-9_-]+(\\.[A-Za-z0-9_-]+)*@" +
          "[^-][A-Za-z0-9-]+(\\.[A-Za-z0-9-]+)*(\\.[A-Za-z]{2,})$")
      ]],
      password: ['', [Validators.required, strongPasswordValidator]],
      address: ['', Validators.required],
      numberCellphone: ['', [
        Validators.required,
        Validators.pattern("^[0-9]*$")
      ]]
    });
  }

  async register(): Promise<void> {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      Swal.fire("Error", "Invalid form", "error");
      return;
    }

    this.loadingRegister = true;

    try {
      let request = this.registerForm.value;
      request.email = request.email.toLowerCase();

      const resp = await lastValueFrom(this.authService.signUp(request));


      this.name = resp.name;
      this.registered = true;

    } catch (e) {
      Swal.fire("Error", "Register error", "error");
    } finally {
      this.loadingRegister = false;
    }
  }

  public getErrorsForm(field: string): string {
    const control = this.registerForm.get(field);
    if (!control || !control.touched) return '';

    if (control.hasError('required')) return ErrorsForm.REQUIRED;
    if (field === 'email' && control.hasError('pattern')) return ErrorsForm.EMAIL_FORMAT;
    if (field === 'numberCellphone' && control.hasError('pattern')) return ErrorsForm.ONLY_NUMBER;

    return '';
  }




}
