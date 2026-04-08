import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Slider } from "./slider/slider";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Slider],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('slide');
}
