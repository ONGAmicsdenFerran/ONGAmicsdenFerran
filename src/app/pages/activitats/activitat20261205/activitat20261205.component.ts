import { Component } from '@angular/core';
import {FooterComponent} from "../../../shared/components/footer/footer.component";
import {HeaderComponent} from "../../../shared/components/header/header.component";

@Component({
  selector: 'app-activitat20261205',
  standalone: true,
    imports: [
        FooterComponent,
        HeaderComponent
    ],
  templateUrl: './activitat20261205.component.html',
  styleUrl: './activitat20261205.component.scss'
})
export class Activitat20261205Component {
  title = "Concert Solidari SOROCHE"
}
