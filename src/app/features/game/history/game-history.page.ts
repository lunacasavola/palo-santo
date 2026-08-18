import { Component, OnInit, inject } from '@angular/core';
import { UiSessionService } from '../../../core/services/ui-session.service';
import { APP_META } from '../../../core/constants/app.constants';

interface HistoryYear {
  year: number;
  title: string;
  summary: string;
  locked: boolean;
}

@Component({
  selector: 'app-game-history',
  templateUrl: './game-history.page.html',
  styleUrls: ['./game-history.page.scss'],
  standalone: false,
})
export class GameHistoryPage implements OnInit {
  private readonly session = inject(UiSessionService);

  years: HistoryYear[] = [];

  ngOnInit(): void {
    const currentYear = this.session.snapshot?.currentYear ?? 1;
    const titles = [
      'El comienzo',
      'Primeros pasos',
      'Creciendo',
      'Más desafíos',
      'Por delante',
      'El futuro',
      'Consolidación',
      'Nuevos rumbos',
      'Madurez',
      'Legado',
      'Cierre de ciclo',
    ];

    this.years = Array.from({ length: APP_META.maxGameYears }, (_, index) => {
      const year = index + 1;
      return {
        year,
        title: titles[Math.min(index, titles.length - 1)],
        summary:
          year <= currentYear
            ? 'Resumen mock del período alcanzado.'
            : 'Todavía no llegaste a este año.',
        locked: year > currentYear,
      };
    });
  }
}
