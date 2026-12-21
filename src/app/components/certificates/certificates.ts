import { Component } from '@angular/core';
import { CERTIFICATES } from '../../data/portfolio.data';

@Component({
  selector: 'app-certificates',
  imports: [],
  templateUrl: './certificates.html',
  styleUrl: './certificates.css',
})
export class Certificates {
  certificates = CERTIFICATES;
}
