import { Component } from '@angular/core';
import { FooterComponent } from 'src/app/shared/layouts/footer/footer.component';
import { HeaderComponent } from 'src/app/shared/layouts/header/header.component';

@Component({
  selector: 'app-sebikotane',
  templateUrl: './sebikotane.component.html',
  styleUrls: ['./sebikotane.component.scss'],
  imports: [HeaderComponent, FooterComponent],
  standalone: true
})
export class SebikotaneComponent {

}
