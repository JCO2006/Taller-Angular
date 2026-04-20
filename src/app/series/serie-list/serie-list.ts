import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { Serie } from '../Serie';
import { SerieService } from '../serie.service';

@Component({
  selector: 'app-serie-list',
  imports: [CommonModule],
  templateUrl: './serie-list.html',
  styleUrl: './serie-list.css',
})
export class SerieListComponent implements OnInit {
  private readonly serieService = inject(SerieService);

  series: Serie[] = [];
  selectedSerie?: Serie;

  ngOnInit(): void {
    this.serieService.getSeries().subscribe((series) => {
      this.series = series;
      this.selectedSerie = series[0];
    });
  }

  get averageSeasons(): number {
    if (this.series.length === 0) {
      return 0;
    }

    const totalSeasons = this.series.reduce((total, serie) => total + serie.seasons, 0);
    return totalSeasons / this.series.length;
  }

  selectSerie(serie: Serie): void {
    this.selectedSerie = serie;
  }
}
