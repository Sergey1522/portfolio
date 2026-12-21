import { Component } from '@angular/core';
import { GOALS, LEARNING_PATH } from '../../data/portfolio.data';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-path',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './path.html',
  styleUrl: './path.css',
})
export class Path {
  learning = LEARNING_PATH;
  goals = GOALS;
}
