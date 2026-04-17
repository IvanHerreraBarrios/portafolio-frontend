import { Component } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {CakeResponse} from "../../../../Core/dto/response/CakeResponse";
import {ActivatedRoute, Router} from "@angular/router";
import {AdminService} from "../../../../Core/services/admin.service";
import {finalize, lastValueFrom} from "rxjs";
import Swal from "sweetalert2";
import {CakeRequest} from "../../../../Core/dto/request/CakeRequest";

@Component({
  selector: 'app-update-cake',
  standalone: false,
  templateUrl: './update-cake.component.html',
  styleUrl: './update-cake.component.css',
})
export class UpdateCakeComponent {
  public updateCakeForm: FormGroup;
  private cakeId!: number;
  public cake?: CakeResponse;

  public loadingPage: boolean = false;    // GET
  public loadingSubmit: boolean = false;  // PUT

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private adminService: AdminService
  ) {

    this.updateCakeForm = this.fb.group({
      infoComunForm: this.fb.group({
        flavor: ['', Validators.required],
        image: ['', Validators.required],
        name: ['', Validators.required],
        idBrand: ['', Validators.required]
      }),
      infoNumberForm: this.fb.group({
        price: ['', Validators.required],
        stock: ['', Validators.required]
      })
    });
  }

  ngOnInit(): void {
    this.cakeId = +this.route.snapshot.paramMap.get('id')!;
    this.loadCake();
  }

  // 🔄 CARGA INICIAL
  loadCake() {
    this.loadingPage = true;

    this.adminService.getCakes()
      .pipe(finalize(() => this.loadingPage = false))
      .subscribe({
        next: (cakes) => {

          this.cake = cakes.find(c => c.id === this.cakeId);

          if (!this.cake) {
            Swal.fire('Error', 'Cookie not found', 'error');
            this.router.navigate(['/admin/cake-list']);
            return;
          }

          this.updateCakeForm.patchValue({
            infoComunForm: {
              flavor: this.cake.flavor,
              image: this.cake.image,
              name: this.cake.name,
              idBrand: this.cake.idBrand
            },
            infoNumberForm: {
              price: this.cake.price,
              stock: this.cake.stock
            }
          });
        },
        error: (err) => {
          console.error(err);
          Swal.fire('Error', 'Could not load data', 'error');
        }
      });
  }

  // 💾 ACTUALIZAR
  async submitUpdate() {

    if (!this.updateCakeForm.valid) {
      Swal.fire('Error', 'Invalid form', 'error');
      this.updateCakeForm.markAllAsTouched();
      return;
    }

    this.loadingSubmit = true;

    try {
      const formData = this.updateCakeForm.value;

      const cakeRequest: CakeRequest = {
        ...formData.infoComunForm,
        ...formData.infoNumberForm
      };

      await lastValueFrom(
        this.adminService.updateCake(this.cakeId, cakeRequest)
      );

      Swal.fire('Updated', 'The cookie was successfully updated', 'success');
      this.router.navigate(['/admin/cake-list']);

    } catch (error) {
      console.error(error);
      Swal.fire('Error', 'Could not update the cookie', 'error');

    } finally {
      this.loadingSubmit = false;
    }
  }
}
