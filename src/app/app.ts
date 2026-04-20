import { Component } from '@angular/core';
import { SerieList } from './series/serie-list/serie-list';

@Component({
  selector: 'app-root',
  imports: [SerieList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
