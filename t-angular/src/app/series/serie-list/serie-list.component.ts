import { Component, OnInit } from '@angular/core';
import {Serie} from '../series';
import { SeriesService } from '../series.service';

@Component({
  selector: 'app-series-list',
  standalone: false,
  templateUrl: './serie-list.component.html',
  styleUrls: ['./serie-list.component.css']
})
export class SerieListComponent implements OnInit {
  series: Serie[] = []
  selectedSerie: Serie | null = null;
  errorMessage = '';

  constructor(private seriesService: SeriesService) {}

  getSeries(): void {
    this.seriesService.getSeries().subscribe({
      next: (data) => {
        this.series = data;
      },
      error: (err) => {
        console.error('Error al cargar las series:', err);
        this.errorMessage = 'No se pudieron cargar las series.';
      }
    });
  }

  ngOnInit(): void {
    this.getSeries();
  }

  averageSeasons(): number {
    if (!this.series || this.series.length === 0) return 0;
    const total = this.series.reduce((acc, serie) => acc + serie.seasons, 0);
    return total / this.series.length;
  }

  
  selectSerie(serie: Serie): void {
    this.selectedSerie = serie;
  }

  onImageError(event: Event): void {
    (event.target as HTMLImageElement).src =
      'https://via.placeholder.com/400x200?text=Image+not+available';
  }
}
