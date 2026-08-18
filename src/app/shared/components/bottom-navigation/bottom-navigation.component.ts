import { Component, Input } from '@angular/core';
import { APP_ROUTES } from '../../../core/constants/routes.constants';

export interface BottomNavItem {
  key: string;
  label: string;
  icon: string;
  link: string;
}

@Component({
  selector: 'app-bottom-navigation',
  templateUrl: './bottom-navigation.component.html',
  styleUrls: ['./bottom-navigation.component.scss'],
  standalone: false,
})
export class BottomNavigationComponent {
  @Input() items: BottomNavItem[] = [
    {
      key: 'summary',
      label: 'Resumen',
      icon: 'home-outline',
      link: `/${APP_ROUTES.gameSummary}`,
    },
    {
      key: 'finances',
      label: 'Finanzas',
      icon: 'wallet-outline',
      link: `/${APP_ROUTES.gameFinances}`,
    },
    {
      key: 'clients',
      label: 'Clientes',
      icon: 'people-outline',
      link: `/${APP_ROUTES.gameClients}`,
    },
    {
      key: 'objectives',
      label: 'Objetivos',
      icon: 'flag-outline',
      link: `/${APP_ROUTES.gameObjectives}`,
    },
    {
      key: 'history',
      label: 'Historia',
      icon: 'book-outline',
      link: `/${APP_ROUTES.gameHistory}`,
    },
  ];
}
