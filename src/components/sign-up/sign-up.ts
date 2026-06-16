import { JsonPipe, CommonModule } from '@angular/common'; 
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router'; 
import { passwordMatched } from '../../CrossFieldValidation/passwordMatched';
import { UserService } from '../../services/user.service'; 

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe, RouterLink, CommonModule], 
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUp {
  userRegister: FormGroup;

  constructor(
    private fb: FormBuilder, 
    private userService: UserService,
    private router: Router
  ) {
    this.userRegister = fb.group(
      {
       
        fullName: ['', [Validators.required, Validators.pattern('[A-Za-z\\s]{3,}')]],
        
       
        email: ['', [Validators.required, Validators.email]],
        
       
        address: fb.group({
          city: ['', [Validators.required]],  
          street: ['', [Validators.required]],
        }),
        
       
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmedPassword: ['', [Validators.required]],
        
       
        gender: ['', [Validators.required]],
        
        referral: [''],
        otherReferral: [''],
      },
      { validators: [passwordMatched()] }, 
    );
  }

  
  get fullName() { return this.userRegister.get('fullName'); }
  get email() { return this.userRegister.get('email'); }
  get city() { return this.userRegister.get('address.city'); }
  get street() { return this.userRegister.get('address.street'); }
  get password() { return this.userRegister.get('password'); }
  get confirmedPassword() { return this.userRegister.get('confirmedPassword'); }
  get gender() { return this.userRegister.get('gender'); }
  get referral() { return this.userRegister.get('referral'); }
  get otherReferral() { return this.userRegister.get('otherReferral'); }

  updateReferral(){
    if(this.referral?.value === "other"){
      this.otherReferral?.setValidators([Validators.required])
    }else{
      this.otherReferral?.clearValidators()
    }
    this.otherReferral?.updateValueAndValidity({emitEvent:false})
  }

  onSubmit() {
    if (this.userRegister.valid) {
      this.userService.registerUser(this.userRegister.value).subscribe({
        next: () => {
          console.log('User registered successfully in JSON Server! ');
          this.router.navigate(['/login']);
        },
        error: (err: any) => console.error('Error registering user:', err)
      });
    } else {
    
      this.userRegister.markAllAsTouched();
    }
  } 
}