import { Component } from '@angular/core';
import {AppBaseComponent} from "../../../../Core/utils/AppBaseComponent";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Router} from "@angular/router";
import {AdminService} from "../../../../Core/services/admin.service";
import Swal from "sweetalert2";
import {CakeRequest} from "../../../../Core/dto/request/CakeRequest";
import {lastValueFrom} from "rxjs";

@Component({
    selector: 'app-register-cake',
    templateUrl: './register-cake.component.html',
    styleUrl: './register-cake.component.css',
    standalone: false
})
export class RegisterCakeComponent extends AppBaseComponent{
  public registerCakeForm: FormGroup;
  public loading: boolean = false; // 👈 NUEVO FLAG
  constructor(private fb: FormBuilder, private router: Router, private adminService: AdminService) {
    super();
    this.registerCakeForm = fb.group(
      {
        infoComunForm : this.fb.group(
          {
            flavor:['', Validators.required],
            image: ['', Validators.required],
            name: ['', Validators.required],
            idBrand: ['', Validators.required],

          }
        ),
        infoNumberForm : fb.group(
          {
            price: ['', Validators.required],
            stock: ['', Validators.required],

          }
        )
      }
    );
  }

  public async btnSend(): Promise<void> {
    if (!this.registerCakeForm.valid) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'There are errors in the form, please review it'
      });

      this.registerCakeForm.markAllAsTouched();
      console.log(this.getAllErrorsForm(this.registerCakeForm));
      return;
    }

    this.loading = true; // 👈 START LOADING

    try {
      const formData = this.registerCakeForm.value;
      const formBasic = formData["infoComunForm"];
      const formNumber = formData["infoNumberForm"];

      const cakeRequest: CakeRequest = {
        ...formBasic,
        ...formNumber,
      };

      console.log(cakeRequest);

      const resp = await lastValueFrom(this.adminService.send(cakeRequest));
      console.log("Await response", resp);

      Swal.fire({
        icon: 'success',
        title: 'Registered',
        text: 'The cookie was successfully registered'
      });

    } catch (err) {
      console.error(err);

      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'The cookie could not be registered'
      });

    } finally {
      this.loading = false; // 👈 STOP LOADING (ALWAYS)
    }
  }
}
