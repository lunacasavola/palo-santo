import { Component } from '@angular/core';
import { addIcons } from 'ionicons';
import {
  bookOutline,
  flagOutline,
  homeOutline,
  peopleOutline,
  walletOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor() {
    addIcons({
      homeOutline,
      walletOutline,
      peopleOutline,
      flagOutline,
      bookOutline,
    });
  }
}
