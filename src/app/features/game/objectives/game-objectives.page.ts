import { Component } from '@angular/core';

interface MockObjective {
  id: string;
  title: string;
  progress: number;
  target: number;
  unit: string;
}

@Component({
  selector: 'app-game-objectives',
  templateUrl: './game-objectives.page.html',
  styleUrls: ['./game-objectives.page.scss'],
  standalone: false,
})
export class GameObjectivesPage {
  readonly objectives: MockObjective[] = [
    {
      id: 'customers',
      title: 'Llegar a 60 clientes',
      progress: 28,
      target: 60,
      unit: 'clientes',
    },
    {
      id: 'reputation',
      title: 'Alcanzar 4 estrellas',
      progress: 3,
      target: 5,
      unit: 'estrellas',
    },
    {
      id: 'years',
      title: 'Completar el primer año',
      progress: 1,
      target: 12,
      unit: 'meses',
    },
  ];
}
