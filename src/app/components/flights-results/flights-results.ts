import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

interface Flight {
  airline: string;
  number: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  price: string;
  logo: string;
}

@Component({
  selector: 'app-flights-results',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './flights-results.html',
  styleUrl: './flights-results.css'
})
export class FlightsResultsComponent {
  bookFlight(flight: Flight) {

    this.router.navigate(

      ['/booking'],

      {

        queryParams: {

          airline: flight.airline,

          from: flight.from,

          to: flight.to,

          price: flight.price,

          departure: flight.departure

        }

      }

    );

  }

  fromCity = '';
  toCity = '';
  departureDate = '';
  returnDate = '';
  travellers = 1;
  travelClass = 'Economy';

  flights: Flight[] = [];
  resultsGenerated = false;

  private logos = {
    indigo: 'https://upload.wikimedia.org/wikipedia/commons/6/69/IndiGo_Logo.svg',
    airIndia: 'https://upload.wikimedia.org/wikipedia/commons/d/d3/Air_India_Logo.svg',
    vistara: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Vistara_Logo.svg/2560px-Vistara_Logo.svg.png',
    spicejet: 'https://upload.wikimedia.org/wikipedia/commons/0/04/SpiceJet_logo.svg',
    goair: 'https://upload.wikimedia.org/wikipedia/commons/4/49/Go_First_logo.svg',
    emirates: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Emirates_logo.svg',
    flydubai: 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Flydubai_logo.svg',
    singapore: 'https://upload.wikimedia.org/wikipedia/commons/6/65/Singapore_Airlines_Logo_2.svg',
    qatar: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Qatar_Airways_Logo.svg',
    british: 'https://upload.wikimedia.org/wikipedia/commons/4/42/British_Airways_Logo.svg',
    lufthansa: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/Lufthansa_Logo_2018.svg',
    thai: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Thai_Airways_Logo.svg'
  };

  allFlights: Flight[] = [
    /* DEL ↔ BOM */
    { airline: 'IndiGo', number: '6E-203', from: 'New Delhi', to: 'Mumbai', departure: '08:30', arrival: '10:45', duration: '2h 15m', price: '₹5,499', logo: this.logos.indigo },
    { airline: 'Air India', number: 'AI-302', from: 'New Delhi', to: 'Mumbai', departure: '11:00', arrival: '13:10', duration: '2h 10m', price: '₹6,299', logo: this.logos.airIndia },
    { airline: 'Vistara', number: 'UK-955', from: 'New Delhi', to: 'Mumbai', departure: '15:45', arrival: '18:00', duration: '2h 15m', price: '₹7,120', logo: this.logos.vistara },
    { airline: 'SpiceJet', number: 'SG-160', from: 'New Delhi', to: 'Mumbai', departure: '19:20', arrival: '21:30', duration: '2h 10m', price: '₹4,899', logo: this.logos.spicejet },

    /* DEL ↔ BLR */
    { airline: 'IndiGo', number: '6E-512', from: 'New Delhi', to: 'Bangalore', departure: '06:15', arrival: '09:00', duration: '2h 45m', price: '₹6,499', logo: this.logos.indigo },
    { airline: 'Vistara', number: 'UK-811', from: 'New Delhi', to: 'Bangalore', departure: '13:30', arrival: '16:20', duration: '2h 50m', price: '₹7,899', logo: this.logos.vistara },

    /* DEL ↔ GOI */
    { airline: 'Go First', number: 'G8-336', from: 'New Delhi', to: 'Goa', departure: '07:45', arrival: '10:25', duration: '2h 40m', price: '₹5,750', logo: this.logos.goair },
    { airline: 'IndiGo', number: '6E-237', from: 'New Delhi', to: 'Goa', departure: '17:10', arrival: '19:50', duration: '2h 40m', price: '₹6,120', logo: this.logos.indigo },

    /* DEL ↔ DXB / international */
    { airline: 'Emirates', number: 'EK-501', from: 'New Delhi', to: 'Dubai', departure: '08:30', arrival: '11:45', duration: '3h 15m', price: '₹25,499', logo: this.logos.emirates },
    { airline: 'IndiGo', number: '6E-1407', from: 'New Delhi', to: 'Dubai', departure: '21:05', arrival: '23:25', duration: '3h 20m', price: '₹17,999', logo: this.logos.indigo },
    { airline: 'Singapore Airlines', number: 'SQ-403', from: 'New Delhi', to: 'Singapore', departure: '01:30', arrival: '09:10', duration: '5h 40m', price: '₹32,000', logo: this.logos.singapore },
    { airline: 'Thai Airways', number: 'TG-316', from: 'New Delhi', to: 'Bangkok', departure: '23:30', arrival: '05:25', duration: '4h 25m', price: '₹21,300', logo: this.logos.thai },
    { airline: 'Cebu Pacific', number: '5J-098', from: 'New Delhi', to: 'Manila', departure: '20:10', arrival: '08:40', duration: '7h 30m', price: '₹34,500', logo: this.logos.singapore },
    { airline: 'Singapore Airlines', number: 'SQ-918', from: 'New Delhi', to: 'Manila', departure: '01:30', arrival: '17:20', duration: '10h 50m', price: '₹38,750', logo: this.logos.singapore },
    { airline: 'Qatar Airways', number: 'QR-571', from: 'New Delhi', to: 'Doha', departure: '04:05', arrival: '06:00', duration: '3h 55m', price: '₹22,400', logo: this.logos.qatar },
    { airline: 'British Airways', number: 'BA-256', from: 'New Delhi', to: 'London', departure: '13:50', arrival: '18:35', duration: '9h 15m', price: '₹48,990', logo: this.logos.british },
    { airline: 'Lufthansa', number: 'LH-761', from: 'New Delhi', to: 'Frankfurt', departure: '13:30', arrival: '18:25', duration: '8h 25m', price: '₹46,500', logo: this.logos.lufthansa },

    /* BOM hubs */
    { airline: 'FlyDubai', number: 'FZ-302', from: 'Mumbai', to: 'Dubai', departure: '05:30', arrival: '07:45', duration: '3h 15m', price: '₹19,999', logo: this.logos.flydubai },
    { airline: 'Emirates', number: 'EK-501', from: 'Mumbai', to: 'Dubai', departure: '04:10', arrival: '06:00', duration: '3h 20m', price: '₹21,750', logo: this.logos.emirates },
    { airline: 'IndiGo', number: '6E-103', from: 'Mumbai', to: 'New Delhi', departure: '07:00', arrival: '09:15', duration: '2h 15m', price: '₹5,299', logo: this.logos.indigo },
    { airline: 'Vistara', number: 'UK-940', from: 'Mumbai', to: 'New Delhi', departure: '18:30', arrival: '20:45', duration: '2h 15m', price: '₹6,540', logo: this.logos.vistara },
    { airline: 'IndiGo', number: '6E-682', from: 'Mumbai', to: 'Goa', departure: '09:10', arrival: '10:25', duration: '1h 15m', price: '₹3,499', logo: this.logos.indigo },

    /* BLR / others */
    { airline: 'IndiGo', number: '6E-789', from: 'Bangalore', to: 'New Delhi', departure: '06:55', arrival: '09:50', duration: '2h 55m', price: '₹6,840', logo: this.logos.indigo },
    { airline: 'Singapore Airlines', number: 'SQ-505', from: 'Bangalore', to: 'Singapore', departure: '23:55', arrival: '06:20', duration: '4h 25m', price: '₹28,500', logo: this.logos.singapore }
  ];

  private fallbackAirlines = [
    { airline: 'IndiGo', prefix: '6E', logo: this.logos.indigo, base: 5500 },
    { airline: 'Air India', prefix: 'AI', logo: this.logos.airIndia, base: 6200 },
    { airline: 'Vistara', prefix: 'UK', logo: this.logos.vistara, base: 7400 },
    { airline: 'Emirates', prefix: 'EK', logo: this.logos.emirates, base: 18500 }
  ];

  constructor(private route: ActivatedRoute, private router: Router) {
    this.route.queryParams.subscribe(params => {
      this.fromCity = params['from'] || '';
      this.toCity = params['to'] || '';
      this.departureDate = params['departure'] || '';
      this.returnDate = params['return'] || '';
      this.travellers = +params['travellers'] || 1;
      this.travelClass = params['class'] || 'Economy';

      const matches = this.allFlights.filter(f =>
        f.from.toLowerCase() === this.fromCity.toLowerCase() &&
        f.to.toLowerCase() === this.toCity.toLowerCase()
      );

      if (matches.length > 0) {
        this.flights = matches;
        this.resultsGenerated = false;
      } else if (this.fromCity && this.toCity) {
        this.flights = this.generateFlightsForRoute(this.fromCity, this.toCity);
        this.resultsGenerated = true;
      } else {
        this.flights = [];
        this.resultsGenerated = false;
      }
    });
  }

  private generateFlightsForRoute(from: string, to: string): Flight[] {
    const seed = (from + to).split('').reduce((s, c) => s + c.charCodeAt(0), 0);
    const slots = [
      { dep: '06:15', arr: '09:05', dur: '2h 50m' },
      { dep: '11:40', arr: '14:45', dur: '3h 05m' },
      { dep: '16:20', arr: '19:35', dur: '3h 15m' },
      { dep: '21:05', arr: '00:25', dur: '3h 20m' }
    ];
    return slots.map((slot, i) => {
      const a = this.fallbackAirlines[(seed + i) % this.fallbackAirlines.length];
      const price = a.base + ((seed * (i + 1)) % 2500);
      return {
        airline: a.airline,
        number: `${a.prefix}-${100 + ((seed + i * 37) % 900)}`,
        from, to,
        departure: slot.dep, arrival: slot.arr, duration: slot.dur,
        price: `₹${price.toLocaleString('en-IN')}`,
        logo: a.logo
      };
    });
  }

  modifySearch() {

    this.router.navigate(['/flights'], {
      queryParams: {
        from: this.fromCity,
        to: this.toCity,
        departure: this.departureDate,
        return: this.returnDate,
        travellers: this.travellers,
        class: this.travelClass
      }
    });

  }

  sortFlights(event: any) {

    const value = event.target.value;

    if (value === 'priceLow') {

      this.flights.sort(
        (a, b) =>
          Number(a.price.replace(/[₹,]/g, '')) -
          Number(b.price.replace(/[₹,]/g, ''))
      );

    }

    if (value === 'priceHigh') {

      this.flights.sort(
        (a, b) =>
          Number(b.price.replace(/[₹,]/g, '')) -
          Number(a.price.replace(/[₹,]/g, ''))
      );

    }

    if (value === 'departure') {

      this.flights.sort(
        (a, b) =>
          a.departure.localeCompare(b.departure)
      );

    }



  }

}
