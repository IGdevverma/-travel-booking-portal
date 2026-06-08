import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './booking.html',
  styleUrl: './booking.css'
})
export class Booking {

  /* =========================
      FLIGHT DETAILS
  ========================= */

  airline = '';
  from = '';
  to = '';
  departure = '';
  price = '';

  /* =========================
      BOOKING FORM
  ========================= */

  bookingData = {

    fullName: '',
    email: '',
    phone: '',
    persons: 1

  };
  router: any;
  booking: any;

  constructor(
    private route: ActivatedRoute
  ) {

    this.route.queryParams.subscribe(params => {

      this.airline = params['airline'] || '';

      this.from = params['from'] || '';

      this.to = params['to'] || '';

      this.departure = params['departure'] || '';

      this.price = params['price'] || '';

    });

  }


  /* =========================
      CONFIRM BOOKING
  ========================= */

  submitBooking(): void {


    if (!this.bookingData.fullName.trim()) {

      alert('Please enter Full Name');
      return;

    }

    if (!this.bookingData.email.trim()) {

      alert('Please enter Email');
      return;

    }

    if (!this.bookingData.phone.trim()) {

      alert('Please enter Phone Number');
      return;

    }

    console.log('Booking Data:', this.bookingData);

    if (!this.bookingData.fullName.trim()) {

      alert('Please enter Full Name');

      return;

    }

    const booking = {

      bookingId: 'TG' + Date.now(),
      bookingDate: new Date().toLocaleString(),

      airline: this.airline,
      from: this.from,
      to: this.to,
      departure: this.departure,
      price: this.price,

      fullName: this.bookingData.fullName,
      email: this.bookingData.email,
      phone: this.bookingData.phone,
      persons: this.bookingData.persons

    };

    const existingBookings =
      JSON.parse(localStorage.getItem('bookings') || '[]');

    existingBookings.push(booking);

    localStorage.setItem(
      'bookings',
      JSON.stringify(existingBookings)
    );

    alert('Booking Confirmed 🎉');
  }
}