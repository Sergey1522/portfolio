import { Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  scrolled = signal(false);
  menuOpen = signal(false);
  links = [
    { href: '#about', label: 'Обо мне' },
    { href: '#skills', label: 'Навыки' },
    { href: '#certificates', label: 'Сертификаты' },
    { href: '#projects', label: 'Проекты' },
    { href: '#path', label: 'Путь' },
    { href: '#contact', label: 'Контакты' },
  ];

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 50);
  }
}
