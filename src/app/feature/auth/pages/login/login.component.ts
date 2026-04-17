import {AfterViewInit, Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {AppBaseComponent} from "../../../../Core/utils/AppBaseComponent";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {AuthService} from "../../../../Core/services/auth.service";
import {Router} from "@angular/router";
import {TokenService} from "../../../../Core/services/token.service";
import {LoginRequest} from "../../../../Core/dto/request/LoginRequest";
import Swal from "sweetalert2";
import {ErrorsForm} from "../../../../Core/enums/ErrorsForm";
import {lastValueFrom} from "rxjs";
declare const google: any;

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrl: './login.component.css',
    standalone: false
})


export class LoginComponent extends AppBaseComponent implements OnInit, AfterViewInit {

  public loginForm: FormGroup;
  public showPassword: boolean = false;

  public loadingLogin: boolean = false;
  public loadingGoogle: boolean = false;

  private googleInitialized = false;

  @ViewChild('googleButton', { static: false })
  googleButton!: ElementRef;

  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
    private router: Router,
    private tokenService: TokenService
  ) {
    super();
    this.loginForm = this.fb.group({
      email: ['', [
        Validators.required,
        Validators.pattern(
          "^(?=.{1,64}@)[A-Za-z0-9_-]+(\\.[A-Za-z0-9_-]+)*@" +
          "[^-][A-Za-z0-9-]+(\\.[A-Za-z0-9-]+)*(\\.[A-Za-z]{2,})$"
        )
      ]],
      password: ['', [Validators.required]],
    });
  }

  // ❌ no UI init aquí
  ngOnInit(): void {}

  // ✅ aquí sí
  ngAfterViewInit(): void {
    this.initGoogleLogin();
  }

  // =========================
  // LOGIN NORMAL
  // =========================
  public async signIn(): Promise<void> {

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loadingLogin = true;

    try {
      let request: LoginRequest = this.loginForm.value;

      request.email = request.email.toLowerCase();
      const response = await lastValueFrom(
        this.authService.signIn(request)
      );

      this.router.navigate(['/home/portfolio']);

    } catch (err) {
      console.error('Error login:', err);

      Swal.fire('Error', 'Login failed', 'error');

    } finally {
      this.loadingLogin = false;
    }
  }

  // =========================
  // PASSWORD VISIBILITY
  // =========================
  toggleShowPassword(): void {
    this.showPassword = !this.showPassword;
  }

  // =========================
  // GOOGLE LOGIN
  // =========================
  private initGoogleLogin(): void {

    const tryInit = () => {

      const button = this.googleButton?.nativeElement;

      if (!button || !(window as any).google?.accounts) {
        setTimeout(tryInit, 100);
        return;
      }

      google.accounts.id.initialize({
        client_id: '701221369676-blbjm8i5bs7dv5m1hndseq74rahch08r.apps.googleusercontent.com',
        callback: (res: any) => this.handleGoogle(res)
      });

      google.accounts.id.renderButton(button, {
        theme: "outline",
        size: "large",
        width: 300
      });
    };

    tryInit();
  }

  private handleGoogle(response: any): void {

    this.loadingGoogle = true;

    const idToken = response.credential;

    this.authService.googleLogin({ idToken }).subscribe({
      next: (res) => {
        this.tokenService.saveToken(res.jwt);
        this.router.navigate(['/home/portfolio']);
        this.loadingGoogle = false;
      },
      error: (err) => {
        console.error("Error Google Login:", err);
        this.loadingGoogle = false;

        Swal.fire('Error', 'Google Login failed', 'error');
      }
    });
  }

  // =========================
  // ERRORS
  // =========================
  public getErrorForm(field: string): string {
    let message;

    if (this.loginForm.get(field)?.touched) {

      if (this.loginForm.get(field)?.hasError('required')) {
        message = ErrorsForm.REQUIRED;
      }

      if (field === 'email' &&
        this.loginForm.get(field)?.hasError('pattern')) {
        message = ErrorsForm.EMAIL_FORMAT;
      }
    }

    return message;
  }
}
