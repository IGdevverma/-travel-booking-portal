import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hotels',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './hotels.html',
  styleUrl: './hotels.css'
})
export class HotelsComponent {

  /* =========================
      STAY TYPE
  ========================= */

  stayType: 'overnight' | 'dayuse' = 'overnight';

  /* =========================
      DESTINATION
  ========================= */

  destination = '';

  showSuggestions = false;

  indianDestinations = [

    {

      name: 'Hyderabad',

      count: '2,735',

      subtitle: 'sightseeing, restaurants',

      image:  'https://images.unsplash.com/photo-1599661046827-dacde6976549?w=200'

    },

    {

      name: 'Mumbai',

      count: '4,177',

      subtitle: 'shopping, restaurants',

      image: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=200' 

    },

    {

      name: 'Chennai',

      count: '2,832',

      subtitle: 'shopping, beaches',

      image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=200'

    },

    {

      name: 'New Delhi',

      count: '12,786',

      subtitle: 'sightseeing, shopping',

      image: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=200'

    },

    {

      name: 'Goa',

      count: '9,254',

      subtitle: 'beaches, nature',

      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=200'

    },

    {

      name: 'Bangalore',

      count: '5,372',

      subtitle: 'shopping, business',

      image: 'https://images.unsplash.com/photo-1508051123996-69f8caf4891e?w=200'

    }

  ];

  internationalDestinations = [

    {

      name: 'Dubai',

      count: '19,464',

      subtitle: 'shopping, beaches',

      image: 'https://images.unsplash.com/photo-1508051123996-69f8caf4891e?w=200'

    },

    {

      name: 'Bangkok',

      count: '12,048',

      subtitle: 'shopping, restaurants',

      image: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=200'

    },

    {

      name: 'Phuket',

      count: '12,290',

      subtitle: 'beaches, romance',

      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=200'

    }

  ];

  filteredIndianDestinations = [...this.indianDestinations];

  filteredInternationalDestinations = [...this.internationalDestinations];

  /* =========================
      DATES
  ========================= */

  checkIn = '';

  checkOut = '';

  minDate = this.getTodayDate();

  /* =========================
      GUESTS
  ========================= */

  adults = 2;

  rooms = 1;

  showGuestDropdown = false;

  /* =========================
      ADD FLIGHT
  ========================= */

  addFlight = false;


  constructor(
    private router: Router
  ) { }

  /* =========================
      TODAY DATE
  ========================= */

  getTodayDate(): string {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
      today.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
      today.getDate()
    ).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  /* =========================
      DESTINATION SEARCH
  ========================= */
  filterDestinations(): void {

    const search = this.destination.toLowerCase();

    this.filteredIndianDestinations =
      this.indianDestinations.filter(city =>
        city.name.toLowerCase().includes(search)
      );

    this.filteredInternationalDestinations =
      this.internationalDestinations.filter(city =>
        city.name.toLowerCase().includes(search)
      );

    this.showSuggestions = true;
  }

  selectDestination(city: any): void {

    this.destination = city.name;

    this.showSuggestions = false;
  }

  /* =========================
      GUEST CONTROLS
  ========================= */

  increaseAdults(): void {

    this.adults++;
  }

  decreaseAdults(): void {

    if (this.adults > 1) {

      this.adults--;
    }
  }

  increaseRooms(): void {

    this.rooms++;
  }

  decreaseRooms(): void {

    if (this.rooms > 1) {

      this.rooms--;
    }
  }

  /* =========================
      DATE VALIDATION
  ========================= */

  onCheckInChange(): void {

    if (
      this.checkOut &&
      this.checkOut < this.checkIn
    ) {

      this.checkOut = '';
    }
  }

  /* =========================
      SEARCH HOTELS
  ========================= */

  searchHotels(): void {

    if (!this.destination.trim()) {

      alert('Please select destination');

      return;
    }

    if (!this.checkIn) {

      alert('Please select Check-In date');

      return;
    }

    if (!this.checkOut) {

      alert('Please select Check-Out date');

      return;
    }

    if (
      this.checkOut < this.checkIn
    ) {

      alert(
        'Check-Out date cannot be before Check-In date'
      );

      return;
    }

    this.router.navigate(
      ['/hotel-results'],
      {
        queryParams: {

          destination: this.destination,

          checkIn: this.checkIn,

          checkOut: this.checkOut,

          adults: this.adults,

          rooms: this.rooms,

          addFlight: this.addFlight
        }
      }
    );
  }
}