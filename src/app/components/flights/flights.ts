import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl
} from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatRadioModule } from '@angular/material/radio';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';

import { Observable, startWith, map } from 'rxjs';
import { Airport, AIRPORTS } from './airports.data';

type TripType = 'oneway' | 'roundtrip';
type TravelClass = 'Economy' | 'Premium Economy' | 'Business' | 'First';

@Component({
  selector: 'app-flights',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    MatDatepickerModule,
    MatButtonModule,
    MatIconModule,
    MatRadioModule,
    MatMenuModule,
    MatDividerModule
  ],
  templateUrl: './flights.html',
  styleUrl: './flights.css'
})
export class FlightsComponent implements OnInit {

  airports: Airport[] = AIRPORTS;
  classes: TravelClass[] = ['Economy', 'Premium Economy', 'Business', 'First'];

  travellerRows: { key: 'adults' | 'children' | 'infants'; title: string; sub: string; min: number; max: number }[] = [
    { key: 'adults',   title: 'Adults',   sub: '12+ yrs',     min: 1, max: 9 },
    { key: 'children', title: 'Children', sub: '2-12 yrs',    min: 0, max: 6 },
    { key: 'infants',  title: 'Infants',  sub: 'Under 2 yrs', min: 0, max: 4 }
  ];

  searchForm!: FormGroup;
  today = new Date();

  filteredFrom!: Observable<Airport[]>;
  filteredTo!: Observable<Airport[]>;

  travellerOpen = signal(false);

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.searchForm = this.fb.group({
      tripType:     ['oneway' as TripType, Validators.required],
      from:         [null as Airport | null, [Validators.required, this.airportValidator]],
      to:           [null as Airport | null, [Validators.required, this.airportValidator]],
      departure:    [this.today, Validators.required],
      returnDate:   [null as Date | null],
      adults:       [1, [Validators.required, Validators.min(1), Validators.max(9)]],
      children:     [0, [Validators.min(0), Validators.max(6)]],
      infants:      [0, [Validators.min(0), Validators.max(4)]],
      travelClass:  ['Economy' as TravelClass, Validators.required]
    }, { validators: [this.distinctCitiesValidator, this.returnAfterDepartureValidator] });

    this.filteredFrom = this.searchForm.controls['from'].valueChanges.pipe(
      startWith(''),
      map(v => this.filterAirports(v))
    );
    this.filteredTo = this.searchForm.controls['to'].valueChanges.pipe(
      startWith(''),
      map(v => this.filterAirports(v))
    );

    this.searchForm.controls['tripType'].valueChanges.subscribe((t: TripType) => {
      const ret = this.searchForm.controls['returnDate'];
      if (t === 'roundtrip') {
        ret.addValidators(Validators.required);
      } else {
        ret.clearValidators();
        ret.setValue(null);
      }
      ret.updateValueAndValidity();
    });
  }

  /* ---------- helpers ---------- */

  private filterAirports(value: string | Airport | null): Airport[] {
    if (!value) return this.airports.slice(0, 8);
    const term = (typeof value === 'string' ? value : `${value.city} ${value.code}`).toLowerCase().trim();
    if (!term) return this.airports.slice(0, 8);
    return this.airports.filter(a =>
      a.city.toLowerCase().includes(term) ||
      a.code.toLowerCase().includes(term) ||
      a.name.toLowerCase().includes(term) ||
      a.country.toLowerCase().includes(term)
    ).slice(0, 12);
  }

  displayAirport = (a: Airport | null): string => a ? `${a.city} (${a.code})` : '';

  private airportValidator(control: AbstractControl) {
    const v = control.value;
    return v && typeof v === 'object' && v.code ? null : { invalidAirport: true };
  }

  private distinctCitiesValidator(group: AbstractControl) {
    const f = group.get('from')?.value as Airport | null;
    const t = group.get('to')?.value as Airport | null;
    if (f && t && f.code === t.code) return { sameCity: true };
    return null;
  }

  private returnAfterDepartureValidator(group: AbstractControl) {
    const trip = group.get('tripType')?.value;
    const dep = group.get('departure')?.value as Date | null;
    const ret = group.get('returnDate')?.value as Date | null;
    if (trip === 'roundtrip' && dep && ret && ret < dep) return { returnBeforeDeparture: true };
    return null;
  }

  /* ---------- swap, traveller box ---------- */

  swapCities() {
    const f = this.searchForm.controls['from'].value;
    const t = this.searchForm.controls['to'].value;
    this.searchForm.patchValue({ from: t, to: f });
  }

  onAirportSelected(_: MatAutocompleteSelectedEvent) { /* hook for analytics */ }

  totalTravellers(): number {
    const { adults, children, infants } = this.searchForm.value;
    return (+adults || 0) + (+children || 0) + (+infants || 0);
  }

  travellerSummary(): string {
    const v = this.searchForm.value;
    return `${this.totalTravellers()} Traveller${this.totalTravellers() > 1 ? 's' : ''} · ${v.travelClass}`;
  }

  changeCount(field: 'adults' | 'children' | 'infants', delta: number) {
    const ctrl = this.searchForm.controls[field];
    const min = field === 'adults' ? 1 : 0;
    const max = field === 'adults' ? 9 : field === 'children' ? 6 : 4;
    const next = Math.max(min, Math.min(max, (+ctrl.value || 0) + delta));
    ctrl.setValue(next);
  }

  /* ---------- submit ---------- */

  onSearch() {
    if (this.searchForm.invalid) {
      this.searchForm.markAllAsTouched();
      return;
    }
    const v = this.searchForm.value;
    this.router.navigate(['/flights-results'], {
      queryParams: {
        tripType: v.tripType,
        from: v.from.city,
        fromCode: v.from.code,
        to: v.to.city,
        toCode: v.to.code,
        departure: (v.departure as Date).toISOString().slice(0, 10),
        return: v.returnDate ? (v.returnDate as Date).toISOString().slice(0, 10) : null,
        adults: v.adults,
        children: v.children,
        infants: v.infants,
        travellers: this.totalTravellers(),
        class: v.travelClass
      }
    });
  }
}