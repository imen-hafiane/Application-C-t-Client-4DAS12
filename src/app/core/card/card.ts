import { Component, input, output } from '@angular/core';
import { Conference } from '../../models/conference';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-card',
  imports: [CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  conf=input.required<Conference>();
  likerFromCard=output<number>();
  addToFavoriteFromCard=output<Conference>();
}
