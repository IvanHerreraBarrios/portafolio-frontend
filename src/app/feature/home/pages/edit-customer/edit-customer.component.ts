import { Component, OnInit } from '@angular/core';
import Swal from "sweetalert2";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { TokenService } from "../../../../Core/services/token.service";
import { AuthService } from "../../../../Core/services/auth.service";
import { lastValueFrom } from "rxjs";
import { ErrorsForm } from "../../../../Core/enums/ErrorsForm";
import {CustomerFormComponent} from "../../../shared/customer-form/customer-form.component";
import {NgIf} from "@angular/common";
import {HeaderComponent} from "../../../shared/header/header.component";
import {CustomerRequest} from "../../../../Core/dto/request/CustomerRequest";
import {strongPasswordValidator} from "../../../../Core/utils/strongPasswordValidator";

@Component({
  selector: 'app-edit-customer',
  templateUrl: './edit-customer.component.html',
  styleUrl: './edit-customer.component.css',
  imports: [
    CustomerFormComponent,
    NgIf,
    HeaderComponent
  ]
})
export class EditCustomerComponent implements OnInit {

  public form: FormGroup;
  public customerId!: number;
  public changePassword = false;
  public loadingUpdate = false;
  public loadingDelete = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private tokenService: TokenService,
    private router: Router
  ) {

    // 🔥 VALIDATORS EXACTAMENTE IGUAL (NO MODIFICADOS)
    this.form = this.fb.group({
      name: ['', []],
      email: ['', [
        Validators.pattern("^(?=.{1,64}@)[A-Za-z0-9_-]+(\\.[A-Za-z0-9_-]+)*@" +
          "[^-][A-Za-z0-9-]+(\\.[A-Za-z0-9-]+)*(\\.[A-Za-z]{2,})$")
      ]],
      password: ['',[strongPasswordValidator]],
      address: ['', []],
      numberCellphone: ['', [
        Validators.pattern("^[0-9]*$")
      ]]
    });
  }

  ngOnInit(): void {
    const info = this.tokenService.getInfoToken();
    this.customerId = info?.CustomerId!;
    this.loadCustomer();
  }



  loadCustomer(): void {
    this.authService.getCustomerById(this.customerId)
      .subscribe(resp => {
        this.form.patchValue(resp);

        // 🔥 IMPORTANTE: evitar que cargue password accidental
        this.form.get('password')?.setValue('');
      });
  }

  // 🔥 ACTIVAR/DESACTIVAR CAMBIO DE PASSWORD
  togglePasswordEdit(): void {
    this.changePassword = !this.changePassword;

    if (!this.changePassword) {
      // limpiar si cancela
      this.form.get('password')?.setValue('');
    }
  }

  // 🔥 UPDATE CORRECTO SEGÚN TU BACKEND
  async update(): Promise<void> {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      Swal.fire("Error", "Invalid form", "error");
      return;
    }

    this.loadingUpdate = true;

    try {

      let request: CustomerRequest = { ...this.form.value };
      request.email = request.email.toLowerCase();

      if (!this.changePassword) {
        request.password = '';
      }

      const res = await lastValueFrom(
        this.authService.updateCustomer(this.customerId, request)
      );

      // 🔥 AQUÍ SE REFRESCA EL TOKEN
      this.tokenService.saveToken(res.jwt);

      Swal.fire("Updated", "Data updated", "success");

      this.changePassword = false;
      this.form.get('password')?.setValue('');

    } catch (e) {
      Swal.fire("Error", "Error updating", "error");

    } finally {
      this.loadingUpdate = false;
    }
  }

  // 🔥 DELETE
  async deleteAccount(): Promise<void> {
    this.loadingDelete = true;

    try {
      await lastValueFrom(
        this.authService.deleteCustomer(this.customerId)
      );
      this.tokenService.clearToken();


      this.router.navigate(['/auth/signIn']);

    } catch (e) {
      Swal.fire("Error", "Could not delete account", "error");

    } finally {
      this.loadingDelete = false;
    }
  }

  confirmDelete(): void {
    Swal.fire({
      title: "Delete account??",
      showCancelButton: true
    }).then(r => {
      if (r.isConfirmed) this.deleteAccount();
    });
  }

  // 🔥 ERRORES (SIN CAMBIOS)
  public getErrorsForm(field: string): string {
    const control = this.form.get(field);
    if (!control || !control.touched) return '';


    if (field === 'email' && control.hasError('pattern')) return ErrorsForm.EMAIL_FORMAT;
    if (field === 'numberCellphone' && control.hasError('pattern')) return ErrorsForm.ONLY_NUMBER;

    return '';
  }
}
