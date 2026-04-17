import { Component } from '@angular/core';
import { CakeResponse } from "../../../../Core/dto/response/CakeResponse";
import { AdminService } from "../../../../Core/services/admin.service";
import { Router } from "@angular/router";
import { lastValueFrom } from "rxjs";
import Swal from "sweetalert2";

@Component({
  selector: 'app-cake-list',
  standalone: false,
  templateUrl: './cake-list.component.html',
  styleUrl: './cake-list.component.css',
})
export class CakeListComponent {

  public cakes: CakeResponse[] = [];

  public loadingPage: boolean = false;

  // 👇 ahora por ID (NO global)
  public deletingId: number | null = null;

  constructor(
    private adminService: AdminService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCakes();
  }

  async loadCakes() {
    this.loadingPage = true;

    try {
      this.cakes = await lastValueFrom(this.adminService.getCakes());
    } catch (error) {
      console.error(error);
      Swal.fire('Error', 'Could not load the cookies', 'error');
    } finally {
      this.loadingPage = false;
    }
  }

  async deleteCake(id?: number) {
    if (!id) return;

    const result = await Swal.fire({
      title: 'Are you sure you want to delete this cookie?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete',
      cancelButtonText: 'Cancel'
    });

    if (!result.isConfirmed) return;

    this.deletingId = id;

    try {
      await lastValueFrom(this.adminService.deleteCake(id));

      Swal.fire('Deleted', 'The cookie has been deleted', 'success');

      await this.loadCakes();

    } catch (error) {
      console.error(error);
      Swal.fire('Error', 'Could not delete the cookie', 'error');

    } finally {
      this.deletingId = null;
    }
  }

  updateCake(id?: number) {
    if (!id) return;
    this.router.navigate(['/admin/update-cake', id]);
  }
}
