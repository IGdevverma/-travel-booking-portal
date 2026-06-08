import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking',

  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl: './booking.html',

  styleUrl: './booking.css'
})

export class Booking {

  bookingData = {

    fullName: '',

    destination: '',

    persons: '',

    date: ''

  };

  submitBooking(){

    console.log(this.bookingData);

    alert('Booking Submitted Successfully');

  }

}