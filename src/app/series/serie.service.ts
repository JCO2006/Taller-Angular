import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { Serie } from './Serie';

@Injectable({
  providedIn: 'root',
})
export class SerieService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.baseUrl;

  getSeries(): Observable<Serie[]> {
    return this.http.get<Serie[]>(this.apiUrl);
  }
}
