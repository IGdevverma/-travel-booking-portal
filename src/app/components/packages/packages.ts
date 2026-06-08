import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-packages',

  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl: './packages.html',

  styleUrl: './packages.css'
})

export class Packages {

  travelPackages = [

    {
      name: 'Goa',
      price: 12000,
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2'
    },

    {
      name: 'Dubai',
      price: 50000,
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c'
    },

    {
      name: 'Manali',
      price: 15000,
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb'
    }

  ];

}