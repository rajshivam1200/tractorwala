import { Component, AfterViewInit } from '@angular/core';
import { FooterComponent } from "../footer/footer.component";
import { StatsComponent } from "../stats/stats.component";
import { VehiclesComponent } from "../vehicles/vehicles.component";
import { FeaturedComponent } from "../featured/featured.component";
import { StrengthsComponent } from "../strengths/strengths.component";
import { NavbarComponent } from "../navbar/navbar.component";
import { ContactComponent } from "../contact/contact.component";
import { TestimonialsComponent } from "../../testimonials/testimonials.component";


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FooterComponent, StatsComponent, VehiclesComponent, FeaturedComponent, StrengthsComponent, NavbarComponent, ContactComponent, TestimonialsComponent, ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
  })
export class HomeComponent implements AfterViewInit {

  // 🎬 Background Image Slider
  ngAfterViewInit() {
    const slides = document.querySelectorAll('.hero-slider .slide');
    let current = 0;

    setInterval(() => {
      if (slides.length === 0) return;
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
    }, 5000); // ⏱ Change every 5 seconds
  }

}
