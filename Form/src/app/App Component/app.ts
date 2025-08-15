import { Component } from '@angular/core';
import { ReactiveForm } from '../Form-Component/reactive-form';

@Component({
  selector: 'app-root',
  imports: [ReactiveForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
