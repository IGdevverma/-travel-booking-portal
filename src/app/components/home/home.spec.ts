import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Home } from './home';
import { Router } from '@angular/router';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
        { provide: Router, useValue: { navigate: jasmine.createSpy('navigate') } }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should filter destinations based on search text', () => {
    component.searchText = 'del';
    component.onSearch();
    expect(component.filteredDestinations).toEqual(['Delhi', 'Dehradun']);

    component.searchText = 'm';
    component.onSearch();
    expect(component.filteredDestinations).toEqual(['Mumbai', 'Manali']);

    component.searchText = 'xyz';
    component.onSearch();
    expect(component.filteredDestinations).toEqual([]);
  });

  it('should select a city and clear filtered destinations', () => {
    component.filteredDestinations = ['Delhi', 'Dehradun'];
    component.selectCity('Delhi');
    expect(component.searchText).toBe('Delhi');
    expect(component.filteredDestinations).toEqual([]);
  });

  it('should filter "from" cities', () => {
    component.fromSearch = 'new';
    component.filterFromCities();
    expect(component.filteredFromCities).toEqual(['New Delhi', 'New York']);
  });

  it('should filter "to" cities', () => {
    component.toSearch = 'lon';
    component.filterToCities();
    expect(component.filteredToCities).toEqual(['London']);
  });

  it('should select "from" city and hide suggestions', () => {
    component.showFromSuggestions = true;
    component.showToSuggestions = true;
    component.selectFromCity('London');
    expect(component.fromSearch).toBe('London');
    expect(component.showFromSuggestions).toBeFalse();
    expect(component.showToSuggestions).toBeFalse();
  });

  it('should select "to" city and hide suggestions', () => {
    component.showFromSuggestions = true;
    component.showToSuggestions = true;
    component.selectToCity('Paris');
    expect(component.toSearch).toBe('Paris');
    expect(component.showToSuggestions).toBeFalse();
    expect(component.showFromSuggestions).toBeFalse();
  });

  it('should increase and decrease traveller count', () => {
    component.travellers = 1;
    component.increaseTraveller();
    expect(component.travellers).toBe(2);
    component.decreaseTraveller();
    expect(component.travellers).toBe(1);
    component.decreaseTraveller(); // Should not go below 1
    expect(component.travellers).toBe(1);
  });

  it('should navigate to flights-results with correct query params on searchFlights', () => {
    const router = TestBed.inject(Router);
    component.fromSearch = 'London';
    component.toSearch = 'Paris';
    component.departureDate = '2026-07-01';
    component.searchFlights();
    expect(router.navigate).toHaveBeenCalledWith(['/flights-results'], { queryParams: { from: 'London', to: 'Paris', departure: '2026-07-01', travellers: 1 } });
  });
});
