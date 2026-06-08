import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Hotel {
  name: string;
  location: string;
  rating: number;
  price: string;
  image: string;
}

@Component({
  selector: 'app-hotel-results',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hotel-results.html',
  styleUrl: './hotel-results.css'
})
export class HotelResultsComponent {

  hotels: Hotel[] = [

    {
      name: 'Taj Palace',
      location: 'New Delhi',
      rating: 5,
      price: '₹8,999 / night',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945'
    },

    {
      name: 'The Oberoi',
      location: 'Mumbai',
      rating: 5,
      price: '₹12,500 / night',
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd'
    },

    {
      name: 'ITC Grand Chola',
      location: 'Chennai',
      rating: 5,
      price: '₹9,999 / night',
      image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461'
    },

    {
      name: 'Leela Palace',
      location: 'Bangalore',
      rating: 5,
      price: '₹11,999 / night',
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa'
    }

  ];

  bookHotel(hotel: Hotel): void {

    alert(
      `Booking ${hotel.name}`
    );

  }

}