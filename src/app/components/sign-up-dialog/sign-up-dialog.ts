import { Component, inject } from '@angular/core';
import { MatButtonModule, MatIconButton } from '@angular/material/button';
import { MatFormFieldModule, MatPrefix, MatSuffix } from '@angular/material/form-field';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { EcommerceStore } from '../../ecommerce.store';
import { SignInDialog } from '../sign-in-dialog/sign-in-dialog';
import { SignUpParams } from '../../models/user';

@Component({
  selector: 'app-sign-up-dialog',
  imports: [
    MatButtonModule,
    MatIconModule,
    MatIcon,
    MatIconButton,
    MatDialogClose,
    MatFormFieldModule,
    MatInputModule,
    MatPrefix,
    ReactiveFormsModule,
  ],
  template: `
    <div class="p-8 min-w-[400px] flex flex-col">
      <div class="flex justify-between">
        <div>
          <h2 class="text-xl font-medium mb-1">Sign Up</h2>
          <p class="text-sm text-gray-500">Join us and start shopping today</p>
        </div>
        <button tabindex="-1" matIconButton class="-mt-2 -mr-2" mat-dialog-close>
          <mat-icon>close</mat-icon>
        </button>
      </div>
      <form class="mt-6 flex flex-col gap-4" [formGroup]="signUpForm" (ngSubmit)="signUp()">
        <mat-form-field class="mb-4">
          <input matInput formControlName="name" type="text" placeholder="Name" />
          <mat-icon matPrefix>person</mat-icon>
        </mat-form-field>
        <mat-form-field class="mb-4">
          <input matInput formControlName="email" type="email" placeholder="Email" />
          <mat-icon matPrefix>email</mat-icon>
        </mat-form-field>
        <mat-form-field class="mb-4">
          <input matInput formControlName="password" type="password" placeholder="Password" />
          <mat-icon matPrefix>lock</mat-icon>
        </mat-form-field>
        <mat-form-field class="mb-4">
          <input
            matInput
            formControlName="confirmPassword"
            type="password"
            placeholder="Confirm Password"
          />
          <mat-icon matPrefix>lock</mat-icon>
        </mat-form-field>
      </form>
      <button type="submit" matButton="filled" class="w-full">Create Account</button>
      <p class="text-sm text-gray-500 mt-2 text-center">
        Already have an account? <a class="text-blue-600" (click)="openSignInDialog()">Sign In</a>
      </p>
    </div>
  `,
  styles: ``,
  host: {
    class: 'block',
  },
})
export class SignUpDialog {
  fb = inject(NonNullableFormBuilder);
  store = inject(EcommerceStore);
  data = inject<{ checkout: boolean }>(MAT_DIALOG_DATA);
  dialogRef = inject(MatDialogRef);
  matDialog = inject(MatDialog);

  signUpForm = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
    confirmPassword: ['', [Validators.required]],
  });

  signUp() {
    if (!this.signUpForm.valid) {
      this.signUpForm.markAllAsTouched();
      return;
    }
    const { name, email, password } = this.signUpForm.value;
    this.store.signUp({
      name,
      email,
      password,
      checkout: this.data?.checkout,
      dialogId: this.dialogRef.id,
    } as SignUpParams);
  }

  openSignInDialog() {
    this.dialogRef.close();
    this.matDialog.open(SignInDialog, {
      disableClose: true,
      data: { checkout: this.data?.checkout },
    });
  }
}
