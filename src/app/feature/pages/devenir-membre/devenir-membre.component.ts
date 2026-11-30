import { Component } from '@angular/core';
import { FooterComponent } from 'src/app/shared/layouts/footer/footer.component';
import { HeaderComponent } from 'src/app/shared/layouts/header/header.component';

@Component({
  selector: 'app-devenir-membre',
  templateUrl: './devenir-membre.component.html',
  styleUrls: ['./devenir-membre.component.scss'],

    imports: [HeaderComponent, FooterComponent],
    standalone: true
})
export class DevenirMembreComponent {

}
