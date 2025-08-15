import {
  AbstractControl,
  ValidationErrors,
  AsyncValidatorFn,
} from '@angular/forms';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

export class CustomValidators {
  static nameValidator(): AsyncValidatorFn {
    const takenNames = ['Farhan Khan', 'Farhanjan', 'KhanJan', 'Farhan'];

    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      if (!control.value) {
        return of(null);
      }

      return of(takenNames.includes(control.value.trim())).pipe(
        delay(5000),
        map((isTaken) => (isTaken ? { nameTaken: true } : null))
      );
    };
  }

  static isUnderAge(control: AbstractControl): ValidationErrors | null {
    const dob = control.value;
    if (!dob) return null;

    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age < 18 ? { underAge: true } : null;
  }
}
