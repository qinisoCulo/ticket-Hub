import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone:false
})
export class Tab1Page {
   citySwiperConfig = {
    slidesPerView: 'auto',
    spaceBetween: 12,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false
    },
    loop: true
  };
  // 🔹 Trending Cities: Data array
  cities = [
    {
      name: 'Johannesburg',
      topEvent: 'AfroBeats Block Party',
      media: 'assets/jhb.jpeg', // Replace with actual image/video
      vibe: 'Lit 🔥'
    },
    {
      name: 'Cape Town',
      topEvent: 'Sunset Jazz Cruise',
      media: 'assets/cpt.jpeg',
      vibe: 'Calm'
    },
    {
      name: 'Durban',
      topEvent: 'Beach Bash',
      media: 'assets/dbn.jpeg',
      vibe: 'Lit 🔥'
    },
    {
      name: 'Pretoria',
      topEvent: 'Art in the Park',
      media: 'assets/pta.jpg',
      vibe: 'Calm'
    }
  ];
  // Define the quiz structure
  quizQuestions: { question: string; options: string[]; selectedAnswer?: string }[] = [
    {
      question: 'What kind of events do you enjoy most?',
      options: ['Live Music', 'Workshops', 'Food & Drink']
    },
    {
      question: 'What time of day do you prefer going out?',
      options: ['Morning', 'Afternoon', 'Night']
    },
    {
      question: 'Pick your vibe:',
      options: ['Chill & Relaxed', 'Energetic', 'Social']
    }
  ];

  constructor(private router: Router) {}

  // Called when a user selects an answer
  selectAnswer(index: number, answer: string) {
    this.quizQuestions[index].selectedAnswer = answer;
  }

  // Highlights the selected answer
  isSelected(index: number, answer: string): boolean {
    return this.quizQuestions[index].selectedAnswer === answer;
  }

  // Save vibe answers and redirect
  saveVibe() {
    const selectedTags = this.quizQuestions.map(q => q.selectedAnswer || '');
    localStorage.setItem('userVibe', JSON.stringify(selectedTags));
    this.router.navigateByUrl('/for-you'); // Optional: replace with your actual path
  }
}
