import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Serie } from '../Serie';
import { SerieService } from '../serie.service';
import { SerieList } from './serie-list';

describe('SerieList', () => {
  let component: SerieList;
  let fixture: ComponentFixture<SerieList>;

  const seriesMock: Serie[] = [
    new Serie(
      1,
      'Breaking Bad',
      'AMC',
      5,
      'A chemistry teacher turns to crime.',
      'https://example.com',
      'https://example.com/poster.jpg',
    ),
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SerieList],
      providers: [
        {
          provide: SerieService,
          useValue: {
            getSeries: () => of(seriesMock),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SerieList);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load the series list', () => {
    expect(component.series.length).toBe(1);
    expect(component.selectedSerie?.name).toBe('Breaking Bad');
  });
});
