import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-slider',
  imports: [CommonModule],
  templateUrl: './slider.html',
  styleUrl: './slider.css',
})
export class Slider {

  images: string[] = [
  'https://telegraphhotel.com/media/m3gbinev/tbilisi.jpg',
  'https://sisnogroup.ge/wp-content/uploads/2024/09/Best-areas-to-buy-property-in-Batumi-1.jpg',
  'https://storage.georgia.travel/images/bakuriani-resort-in-winter.webp',

];
    currentIndex: number = 0;

    get currentImage(): string {
      return this.images[this.currentIndex];
    }

    prev(){
      this.currentIndex = (this.currentIndex -1 + this.images.length) % this.images.length;

    }
    next(){
      this.currentIndex = (this.currentIndex +1) % this.images.length;
    }
}
