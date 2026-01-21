import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Demo } from './demo/demo';
import { Counter } from './counter/counter';
import { Student } from './student/student';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Demo, Counter, Student],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('demo-rdec');
}
