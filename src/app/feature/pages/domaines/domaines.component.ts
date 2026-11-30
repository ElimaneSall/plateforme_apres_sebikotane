import { Component } from '@angular/core';
import { FooterComponent } from 'src/app/shared/layouts/footer/footer.component';
import { HeaderComponent } from 'src/app/shared/layouts/header/header.component';

@Component({
  selector: 'app-domaines',
  templateUrl: './domaines.component.html',
  styleUrls: ['./domaines.component.scss'],
    imports: [HeaderComponent, FooterComponent],
    standalone: true
})
export class DomainesComponent {

}
