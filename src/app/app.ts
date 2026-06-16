import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SpinnerComponent } from '../components/spinner/spinner';
import { ToastComponent } from '../components/toasts/toasts';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SpinnerComponent, ToastComponent], 
  templateUrl: './app.html',
  styleUrl: './app.css' 
})
export class App {
}