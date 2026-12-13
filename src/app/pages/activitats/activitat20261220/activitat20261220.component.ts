import { Component } from '@angular/core';
import {FooterComponent} from "../../../shared/components/footer/footer.component";
import {HeaderComponent} from "../../../shared/components/header/header.component";

@Component({
  selector: 'app-activitat20261220',
  standalone: true,
    imports: [
        FooterComponent,
        HeaderComponent
    ],
  templateUrl: './activitat20261220.component.html',
  styleUrl: './activitat20261220.component.scss'
})
export class Activitat20261220Component {
  title = "Fideuà Solidària per Sam Sam"
}
