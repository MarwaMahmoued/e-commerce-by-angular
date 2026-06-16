import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appTheme]',
  standalone: true
})
export class ThemeDirective {
  
  private isDarkMode: boolean = false;

  constructor(private element: ElementRef) {
    
    this.element.nativeElement.style.cursor = 'pointer';
    this.element.nativeElement.style.transition = 'all 0.3s ease';
  }

  
  @HostListener('click') toggleTheme() {
    this.isDarkMode = !this.isDarkMode; 

  
    const body = document.body;

    if (this.isDarkMode) {
      
      body.style.backgroundColor = '#121212';
      body.style.color = '#ffffff';
      this.element.nativeElement.innerText = ' Light Mode';
      this.element.nativeElement.style.backgroundColor = '#ffffff';
      this.element.nativeElement.style.color = '#121212';
    } else {
      
      body.style.backgroundColor = '#ffffff';
      body.style.color = '#000000';
      this.element.nativeElement.innerText = ' Dark Mode';
      this.element.nativeElement.style.backgroundColor = '#333333';
      this.element.nativeElement.style.color = '#ffffff';
    }
  }
}