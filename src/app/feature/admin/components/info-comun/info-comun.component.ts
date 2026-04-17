import {Component, OnInit} from '@angular/core';
import {ControlContainer, FormBuilder, FormGroup} from "@angular/forms";
import {BrandService} from "../../../../Core/services/brand.service";
import {BrandResponse} from "../../../../Core/dto/response/BrandResponse";

@Component({
    selector: 'app-info-comun',
    templateUrl: './info-comun.component.html',
    styleUrl: './info-comun.component.css',
    standalone: false
})
export class InfoComunComponent implements OnInit {
  public infoComunForm!: FormGroup;
  public brandList: BrandResponse[] = [];

  public loadingBrands: boolean = false; // 👈 NUEVO

  constructor(
    private controlContainer: ControlContainer,
    private brandService: BrandService
  ) {}

  ngOnInit(): void {
    this.infoComunForm = this.controlContainer.control as FormGroup;
    this.infoComunForm = this.infoComunForm.get('infoComunForm') as FormGroup;

    this.loadBrands();
  }

  loadBrands(): void {
    this.loadingBrands = true;

    this.brandService.getAllBrands().subscribe({
      next: (value) => {
        this.brandList = value;
        this.loadingBrands = false;
      },
      error: (err) => {
        console.error(err);
        this.loadingBrands = false;
      }
    });
  }

  getErrorsForm(field: string): string {
    const control = this.infoComunForm.get(field);

    if (!control || !control.touched) return '';

    if (control.hasError('required')) {
      return 'This field is required.';
    }

    return '';
  }
}
