import { Component, inject } from '@angular/core';
import { LoaderService } from '../../services/loader.service'; 

@Component({
  selector: 'app-spinner',
  standalone: true,
  imports: [],
  templateUrl: './spinner.html',
  styleUrl: './spinner.css'
})
export class SpinnerComponent {

  loaderService = inject(LoaderService);
}