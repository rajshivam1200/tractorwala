import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface VehicleItem {
  id: number;
  title: string;
  year: number;
  km: number; // kilometers driven
  fuel: string;
  condition: string;
  price: number; // in INR
  imageUrl: string;
}

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './inventory.component.html',
  styleUrl: './inventory.component.scss'
})
export class InventoryComponent {
  searchQuery = '';
  sortBy: 'newest' | 'oldest' | 'priceLow' | 'priceHigh' = 'newest';

  vehicles: VehicleItem[] = [
    {
      id: 1,
      title: 'Mahindra Scorpio',
      year: 2015,
      km: 95000,
      fuel: 'Diesel',
      condition: 'Good',
      price: 520000,
      imageUrl:
        'https://images.unsplash.com/photo-1519648023493-d82b5f8d7b8a?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 2,
      title: 'Ford EcoSport',
      year: 2016,
      km: 89000,
      fuel: 'Diesel',
      condition: 'Fair',
      price: 450000,
      imageUrl:
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 3,
      title: 'Solis 2024',
      year: 2017,
      km: 75000,
      fuel: 'Diesel',
      condition: 'Good',
      price: 300000,
      imageUrl:
        'https://images.unsplash.com/photo-1598478873117-aa9053f0ad1c?q=80&w=1974&auto=format&fit=crop'
    },
    {
      id: 4,
      title: 'Honda City',
      year: 2019,
      km: 52000,
      fuel: 'Petrol',
      condition: 'Very Good',
      price: 650000,
      imageUrl:
        'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=2069&auto=format&fit=crop'
    },
    {
      id: 5,
      title: 'Toyota Innova Crysta',
      year: 2020,
      km: 45000,
      fuel: 'Petrol',
      condition: 'Excellent',
      price: 1400000,
      imageUrl:
        'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?q=80&w=2069&auto=format&fit=crop'
    },
    {
      id: 6,
      title: 'Maruti Swift VDI',
      year: 2018,
      km: 62000,
      fuel: 'Diesel',
      condition: 'Good',
      price: 420000,
      imageUrl:
        'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1974&auto=format&fit=crop'
    }
  ];

  get displayedVehicles(): VehicleItem[] {
    const query = this.searchQuery.trim().toLowerCase();

    const filtered = this.vehicles.filter((v) => {
      if (!query) return true;
      const haystack = [
        v.title,
        v.fuel,
        v.condition,
        String(v.year),
        `${v.km}`
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });

    const sorted = [...filtered].sort((a, b) => {
      switch (this.sortBy) {
        case 'newest':
          return b.year - a.year;
        case 'oldest':
          return a.year - b.year;
        case 'priceLow':
          return a.price - b.price;
        case 'priceHigh':
          return b.price - a.price;
      }
    });

    return sorted;
  }

  formatKm(km: number): string {
    return `${km.toLocaleString('en-IN')} km`;
  }

  formatPrice(amount: number): string {
    return `₹${amount.toLocaleString('en-IN')}`;
  }
}
