import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-carte-profil',
  styleUrl: './carte-profil.css',
  templateUrl: './carte-profil.html',
})
export class CarteProfil {
  nom = signal('Your Name');
}
