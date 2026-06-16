import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appZoom]',
  standalone: true 
})
export class ZoomDirective {

  
  constructor(private element: ElementRef) {
    
    this.element.nativeElement.style.transition = 'transform 0.3s ease';
  }

 
  @HostListener('mouseover') mouseover() {
    this.element.nativeElement.style.transform = 'scale(1.1)';
    this.element.nativeElement.style.boxShadow = '0 8px 16px rgba(0,0,0,0.2)'; 
  }

 
  @HostListener('mouseout') mouseout() {
    this.element.nativeElement.style.transform = 'scale(1.0)';
    this.element.nativeElement.style.boxShadow = 'none'; 
  }
}