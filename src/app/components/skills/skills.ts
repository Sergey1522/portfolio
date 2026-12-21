import { Component } from '@angular/core';
import { ALSO_LEARNING, SKILLS, SOFT_SKILLS, TECH_STACK } from '../../data/portfolio.data';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  skills = SKILLS;
  techStack = TECH_STACK;
  alsoLearning = ALSO_LEARNING;
  softSkills = SOFT_SKILLS;
}
