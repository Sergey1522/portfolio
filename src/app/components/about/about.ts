import { Component } from '@angular/core';
import { ABOUT_TEXT, PERSON, TOTAL_STUDY_MONTHS } from '../../data/portfolio.data';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  studyMonths = TOTAL_STUDY_MONTHS;
  person = PERSON;
  about = ABOUT_TEXT;
}
