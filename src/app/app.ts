import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Learning3_CounterApp');
  protected readonly appName = 'Counter Application';
  countVar = 0;

  incrementCount() {
    this.countVar++;
  }

  decrementCount() {
    if(this.countVar > 0)
      this.countVar--;
    else
      alert("Count cannot be negative");
  }
  resetCount() {
    this.countVar = 0;
  }
}
