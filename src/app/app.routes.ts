import { Routes } from '@angular/router';
import { FlightsComponent } from './components/flights/flights';
import { FlightsResultsComponent } from './components/flights-results/flights-results';
import { Home } from './components/home/home';
import { Packages } from './components/packages/packages';
import { Booking } from './components/booking/booking';
import { Login } from './components/login/login';
import { MyBookingsComponent } from './components/my-bookings/my-bookings';
import { HotelsComponent } from './components/hotels/hotels';
import { HotelResultsComponent } from './components/hotel-results/hotel-results';


export const routes: Routes = [

  {
    path: '',
    component: Home
  },

  {
    path: 'packages',
    component: Packages
  },

  {
    path: 'booking',
    component: Booking
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'flights',
    component: FlightsComponent
  },

  {
    path: 'flights-results',
    component: FlightsResultsComponent
  },

  {
    path: 'my-bookings',
    component: MyBookingsComponent
  },

  {
    path: 'hotels',
    component: HotelsComponent
  },

  {
    path: 'hotel-results',

    component: HotelResultsComponent
  }

];