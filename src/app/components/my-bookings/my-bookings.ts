import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-bookings.html',
  styleUrl: './my-bookings.css'
})
export class MyBookingsComponent {

  bookings: any[] = [];

  ngOnInit(): void {

    this.bookings =
      JSON.parse(localStorage.getItem('bookings') || '[]');

  }
  downloadTicket(booking: any): void {

    const doc = new jsPDF();

    /* HEADER */

    doc.setFontSize(22);

    doc.text('TravelGo Flight Ticket', 20, 20);

    /* LINE */

    doc.line(20, 25, 190, 25);

    /* BOOKING DETAILS */

    doc.setFontSize(12);

    doc.text(`Booking ID: ${booking.bookingId}`, 20, 40);

    doc.text(`Passenger: ${booking.fullName}`, 20, 50);

    doc.text(`Email: ${booking.email}`, 20, 60);

    doc.text(`Phone: ${booking.phone}`, 20, 70);

    doc.text(`Airline: ${booking.airline}`, 20, 80);

    doc.text(`Route: ${booking.from} → ${booking.to}`, 20, 90);

    doc.text(`Departure: ${booking.departure}`, 20, 100);

    doc.text(`Travellers: ${booking.persons}`, 20, 110);

    doc.text(`Price: ${booking.price}`, 20, 120);

    if (booking.bookingDate) {

      doc.text(

        `Booked On: ${booking.bookingDate}`,

        20,

        130

      );

    }

    /* FOOTER */

    doc.setFontSize(10);

    doc.text(

      'Thank you for choosing TravelGo ✈️',

      20,

      160

    );

    /* DOWNLOAD */

    doc.save(

      `TravelGo-Ticket-${booking.bookingId}.pdf`

    );

  }



  cancelBooking(index: number): void {

    this.bookings.splice(index, 1);

    localStorage.setItem(
      'bookings',
      JSON.stringify(this.bookings)
    );

  }

}