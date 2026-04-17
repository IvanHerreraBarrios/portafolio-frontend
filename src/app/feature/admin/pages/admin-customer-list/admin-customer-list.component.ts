import { Component, OnInit } from '@angular/core';
import { CustomerResponseList } from "../../../../Core/dto/response/CustomerResponseList";
import { AuthService } from "../../../../Core/services/auth.service";
import Swal from "sweetalert2";

@Component({
  selector: 'app-admin-customer-list',
  standalone: false,
  templateUrl: './admin-customer-list.component.html',
  styleUrl: './admin-customer-list.component.css',
})
export class AdminCustomerListComponent implements OnInit {

  customers: CustomerResponseList[] = [];

  loadingPage: boolean = false;

  // 👇 control por ID (mejor que boolean global)
  deletingId: number | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.loadingPage = true;

    this.authService.getAllCustomers().subscribe({
      next: (data) => {
        this.customers = data;
        this.loadingPage = false;
      },
      error: (err) => {
        console.error(err);
        Swal.fire('Error', 'Could not load customers', 'error');
        this.loadingPage = false;
      }
    });
  }

  deleteCustomer(id: number): void {

    Swal.fire({
      title: 'Delete customer?',
      text: 'This action cannot be undone',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete',
      cancelButtonText: 'Cancel'
    }).then(result => {

      if (!result.isConfirmed) return;

      this.deletingId = id;

      this.authService.deleteCustomer(id).subscribe({
        next: () => {
          Swal.fire('Deleted', 'Customer has been deleted', 'success');
          this.deletingId = null;
          this.loadCustomers();
        },
        error: (err) => {
          Swal.fire(
            'Error',
            err?.error?.message || err.message || 'Error deleting customer',
            'error'
          );
          this.deletingId = null;
        }
      });

    });
  }
}
