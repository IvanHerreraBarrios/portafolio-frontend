import { AbstractControl, ValidationErrors } from '@angular/forms';

export function strongPasswordValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value || '';

  const errors: any = {};

  if (!value) return null;

  if (value.length < 8) {
    errors.minlength = true;
  }

  if (!/[A-Z]/.test(value)) {
    errors.uppercase = true;
  }

  if (!/[a-z]/.test(value)) {
    errors.lowercase = true;
  }

  if (!/[0-9]/.test(value)) {
    errors.number = true;
  }

  if (!/[^A-Za-z0-9]/.test(value)) {
    errors.special = true;
  }

  return Object.keys(errors).length ? errors : null;
}
