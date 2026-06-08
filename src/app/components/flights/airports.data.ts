export interface Airport {
  code: string;
  city: string;
  name: string;
  country: string;
}

export const AIRPORTS: Airport[] = [
  { code: 'DEL', city: 'New Delhi',   name: 'Indira Gandhi International Airport', country: 'India' },
  { code: 'BOM', city: 'Mumbai',      name: 'Chhatrapati Shivaji Maharaj Intl',    country: 'India' },
  { code: 'BLR', city: 'Bangalore',   name: 'Kempegowda International Airport',    country: 'India' },
  { code: 'MAA', city: 'Chennai',     name: 'Chennai International Airport',       country: 'India' },
  { code: 'HYD', city: 'Hyderabad',   name: 'Rajiv Gandhi International Airport',  country: 'India' },
  { code: 'CCU', city: 'Kolkata',     name: 'Netaji Subhas Chandra Bose Intl',     country: 'India' },
  { code: 'GOI', city: 'Goa',         name: 'Dabolim Airport',                     country: 'India' },
  { code: 'PNQ', city: 'Pune',        name: 'Pune Airport',                        country: 'India' },
  { code: 'JAI', city: 'Jaipur',      name: 'Jaipur International Airport',        country: 'India' },
  { code: 'AMD', city: 'Ahmedabad',   name: 'Sardar Vallabhbhai Patel Intl',       country: 'India' },
  { code: 'LKO', city: 'Lucknow',     name: 'Chaudhary Charan Singh Intl',         country: 'India' },
  { code: 'COK', city: 'Kochi',       name: 'Cochin International Airport',        country: 'India' },
  { code: 'IXC', city: 'Chandigarh',  name: 'Chandigarh International Airport',    country: 'India' },
  { code: 'TRV', city: 'Thiruvananthapuram', name: 'Trivandrum International',     country: 'India' },

  { code: 'DXB', city: 'Dubai',       name: 'Dubai International Airport',         country: 'UAE' },
  { code: 'AUH', city: 'Abu Dhabi',   name: 'Zayed International Airport',         country: 'UAE' },
  { code: 'SHJ', city: 'Sharjah',     name: 'Sharjah International Airport',       country: 'UAE' },
  { code: 'DOH', city: 'Doha',        name: 'Hamad International Airport',         country: 'Qatar' },
  { code: 'RUH', city: 'Riyadh',      name: 'King Khalid International Airport',   country: 'Saudi Arabia' },
  { code: 'JED', city: 'Jeddah',      name: 'King Abdulaziz International',        country: 'Saudi Arabia' },

  { code: 'SIN', city: 'Singapore',   name: 'Changi Airport',                      country: 'Singapore' },
  { code: 'BKK', city: 'Bangkok',     name: 'Suvarnabhumi Airport',                country: 'Thailand' },
  { code: 'HKT', city: 'Phuket',      name: 'Phuket International Airport',        country: 'Thailand' },
  { code: 'KUL', city: 'Kuala Lumpur',name: 'Kuala Lumpur International',          country: 'Malaysia' },
  { code: 'HKG', city: 'Hong Kong',   name: 'Hong Kong International Airport',     country: 'Hong Kong' },
  { code: 'NRT', city: 'Tokyo',       name: 'Narita International Airport',        country: 'Japan' },
  { code: 'ICN', city: 'Seoul',       name: 'Incheon International Airport',       country: 'South Korea' },
  { code: 'PEK', city: 'Beijing',     name: 'Beijing Capital International',       country: 'China' },
  { code: 'PVG', city: 'Shanghai',    name: 'Shanghai Pudong International',       country: 'China' },
  { code: 'DPS', city: 'Bali',        name: 'Ngurah Rai International Airport',    country: 'Indonesia' },
  { code: 'MLE', city: 'Male',        name: 'Velana International Airport',        country: 'Maldives' },
  { code: 'CMB', city: 'Colombo',     name: 'Bandaranaike International',          country: 'Sri Lanka' },
  { code: 'KTM', city: 'Kathmandu',   name: 'Tribhuvan International Airport',     country: 'Nepal' },
  { code: 'SGN', city: 'Ho Chi Minh City', name: 'Tan Son Nhat International',     country: 'Vietnam' },

  { code: 'LHR', city: 'London',      name: 'Heathrow Airport',                    country: 'United Kingdom' },
  { code: 'MAN', city: 'Manchester',  name: 'Manchester Airport',                  country: 'United Kingdom' },
  { code: 'CDG', city: 'Paris',       name: 'Charles de Gaulle Airport',           country: 'France' },
  { code: 'FRA', city: 'Frankfurt',   name: 'Frankfurt Airport',                   country: 'Germany' },
  { code: 'MUC', city: 'Munich',      name: 'Munich Airport',                      country: 'Germany' },
  { code: 'AMS', city: 'Amsterdam',   name: 'Schiphol Airport',                    country: 'Netherlands' },
  { code: 'FCO', city: 'Rome',        name: 'Leonardo da Vinci Intl',              country: 'Italy' },
  { code: 'BCN', city: 'Barcelona',   name: 'Barcelona–El Prat Airport',           country: 'Spain' },
  { code: 'MAD', city: 'Madrid',      name: 'Adolfo Suárez Madrid–Barajas',        country: 'Spain' },
  { code: 'ZRH', city: 'Zurich',      name: 'Zurich Airport',                      country: 'Switzerland' },
  { code: 'IST', city: 'Istanbul',    name: 'Istanbul Airport',                    country: 'Turkey' },

  { code: 'JFK', city: 'New York',    name: 'John F. Kennedy International',       country: 'USA' },
  { code: 'EWR', city: 'New York',    name: 'Newark Liberty International',        country: 'USA' },
  { code: 'LAX', city: 'Los Angeles', name: 'Los Angeles International',           country: 'USA' },
  { code: 'ORD', city: 'Chicago',     name: 'O\'Hare International Airport',       country: 'USA' },
  { code: 'SFO', city: 'San Francisco', name: 'San Francisco International',       country: 'USA' },
  { code: 'IAD', city: 'Washington DC', name: 'Washington Dulles International',   country: 'USA' },
  { code: 'LAS', city: 'Las Vegas',   name: 'Harry Reid International Airport',    country: 'USA' },

  { code: 'YYZ', city: 'Toronto',     name: 'Toronto Pearson International',       country: 'Canada' },
  { code: 'YVR', city: 'Vancouver',   name: 'Vancouver International Airport',     country: 'Canada' },
  { code: 'SYD', city: 'Sydney',      name: 'Sydney Kingsford Smith',              country: 'Australia' },
  { code: 'MEL', city: 'Melbourne',   name: 'Melbourne Airport',                   country: 'Australia' },
  { code: 'CPT', city: 'Cape Town',   name: 'Cape Town International Airport',     country: 'South Africa' },
  { code: 'CAI', city: 'Cairo',       name: 'Cairo International Airport',         country: 'Egypt' },
  { code: 'GRU', city: 'Sao Paulo',   name: 'São Paulo–Guarulhos International',   country: 'Brazil' }
];
