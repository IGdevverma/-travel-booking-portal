import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  /* =========================
      TRIP TYPE
  ========================= */

  tripType: string = 'oneway';

  /* =========================
      SEARCH FIELDS
  ========================= */

  fromSearch: string = '';
  toSearch: string = '';

  departureDate: string = '';
  returnDate: string = '';

  travellers: number = 1;

  /* =========================
      DATE VALIDATION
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

minDate = this.getTodayDate();

  /* =========================
      POPUP CONTROLS
  ========================= */

  showFromSuggestions: boolean = false;
  showToSuggestions: boolean = false;
  showTravellerBox: boolean = false;

  /* =========================
      CITIES
  ========================= */

  cities: string[] = [

    'New Delhi',
    'Mumbai',
    'Goa',
    'Bangalore',
    'Chennai',
    'Hyderabad',
    'Kolkata',
    'Jaipur',

    'Dubai',
    'Abu Dhabi',

    'London',
    'Paris',

    'Singapore',
    'Bangkok',
    'Tokyo',

    'Sydney',
    'Toronto',

    'Berlin',
    'Rome',
    'Barcelona',

    'Male',
    'Bali',
    'Istanbul',
    'Moscow',
    'Seoul',
    'Doha',
    'Kathmandu',
    'Colombo',
    'Zurich',
    'Amsterdam'

  ];

  /* =========================
      DESTINATION SECTIONS
  ========================= */

  visaFreeDestinations: string[] = [

    'Male',
    'Colombo',
    'Mauritius',
    'Hong Kong',
    'Paro'

  ];

  eVisaDestinations: string[] = [

    'Dubai',
    'Tokyo',
    'Bali',
    'Ho Chi Minh City'

  ];

  popularIndianCities: string[] = [

    'New Delhi',
    'Mumbai',
    'Goa',
    'Bangalore',
    'Chennai',
    'Hyderabad'

  ];

  /* =========================
      FILTERED LISTS
  ========================= */

  filteredFromCities: string[] = [...this.cities];
  filteredToCities: string[] = [...this.cities];

  constructor(private router: Router) {}

  /* =========================
      FROM SEARCH
  ========================= */

  filterFromCities(): void {

    this.filteredFromCities = this.cities.filter(city =>
      city.toLowerCase().includes(
        this.fromSearch.toLowerCase()
      )
    );

  }

  /* =========================
      TO SEARCH
  ========================= */

  filterToCities(): void {

    this.filteredToCities = this.cities.filter(city =>
      city.toLowerCase().includes(
        this.toSearch.toLowerCase()
      )
    );

  }

  /* =========================
      SELECT FROM CITY
  ========================= */

  selectFromCity(city: string): void {

    this.fromSearch = city;
    this.showFromSuggestions = false;

  }

  /* =========================
      SELECT TO CITY
  ========================= */

  selectToCity(city: string): void {

    this.toSearch = city;
    this.showToSuggestions = false;

  }

  /* =========================
      TRAVELLERS
  ========================= */

  increaseTraveller(): void {

    this.travellers++;

  }

  decreaseTraveller(): void {

    if (this.travellers > 1) {

      this.travellers--;

    }

  }

  /* =========================
      SEARCH FLIGHTS
  ========================= */

  searchFlights(): void {

    if (!this.fromSearch.trim()) {

      alert('Please select From City');
      return;

    }

    if (!this.toSearch.trim()) {

      alert('Please select To City');
      return;

    }

    if (!this.departureDate) {

      alert('Please select Departure Date');
      return;

    }
    /* ROUND TRIP VALIDATION */

    if (

      this.tripType === 'roundtrip' &&

      !this.returnDate

    ) {

      alert('Please select Return Date');

      return;

    }

    if (
      this.returnDate &&
      this.returnDate < this.departureDate
    ) {

      alert(
        'Return Date cannot be before Departure Date'
      );

      return;

    }

    this.router.navigate(
      ['/flights-results'],
      {
        queryParams: {

          from: this.fromSearch,
          to: this.toSearch,

          departure: this.departureDate,
          return: this.returnDate,

          travellers: this.travellers,
          tripType: this.tripType

        }
      }
    );

  }

  onDepartureChange(): void {

    if (
      this.returnDate &&
      this.returnDate < this.departureDate
    ) {

      this.returnDate = '';

    }

  }

  swapCities(): void {

    const temp = this.fromSearch;

    this.fromSearch = this.toSearch;

    this.toSearch = temp;

  }

  onTripTypeChange(): void {

    if (this.tripType !== 'roundtrip') {

      this.returnDate = '';

    }

  }
}