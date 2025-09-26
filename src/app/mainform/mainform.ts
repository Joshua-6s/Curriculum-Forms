import { Component, computed } from '@angular/core';
import { Header } from '../header/header';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-mainform',
  imports: [ReactiveFormsModule,Header],
  templateUrl: './mainform.html',
  styleUrl: './mainform.css'
})
export class Mainform {
  userForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('',Validators.pattern(/^[0-9]{10}$/)),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  })
  submitting = false;
  showPassword = false;

  passwordStrength = computed(() => {
    const pwd = this.userForm.get('password')?.value || '';
    if(!pwd) return { percent: '0%', level: 'empty', label: 'Weak' };
    let score = 0;
    if(pwd.length >= 6) score++;
    if(pwd.length >= 10) score++;
    if(/[A-Z]/.test(pwd)) score++;
    if(/[a-z]/.test(pwd)) score++;
    if(/\d/.test(pwd)) score++;
    if(/[^A-Za-z0-9]/.test(pwd)) score++;
    const percent = Math.min(100, (score/6)*100);
    let level = 'weak';
    let label = 'Weak';
    if(percent >= 75) { level = 'strong'; label = 'Strong'; }
    else if(percent >= 50) { level = 'medium'; label = 'Medium'; }
    return { percent: percent + '%', level, label };
  });

  isInvalid(controlName: string) {
    const c = this.userForm.get(controlName);
    return !!c && c.invalid && (c.dirty || c.touched);
  }

  togglePassword() { this.showPassword = !this.showPassword; }

  onSubmit() {
    if(this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }
    this.submitting = true;
    setTimeout(() => {
      alert('Form submitted');
      this.submitting = false;
      this.userForm.reset();
    }, 900);
  }
}
