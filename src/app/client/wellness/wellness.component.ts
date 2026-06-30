import { Component } from '@angular/core';

@Component({
  selector: 'app-wellness',
  templateUrl: './wellness.component.html'
})
export class WellnessComponent {
  facilities = [
    { name: 'Thermal Pools',     icon: 'pool',             desc: 'Three distinct temperatures designed to invigorate circulation and promote metabolic detoxification.' },
    { name: 'Hammam',            icon: 'hot_tub',          desc: 'An authentic marble-clad ritual space offering traditional exfoliation and steam-based relaxation.' },
    { name: 'Vitality Pool',     icon: 'water_drop',       desc: 'Hydro-massage stations and air loungers engineered to target key muscle groups for deep tension relief.' },
    { name: 'Meditation Garden', icon: 'potted_plant',     desc: 'A lush, outdoor sanctuary of native flora designed for silent reflection and sensory connection.' },
    { name: 'Fitness Studio',    icon: 'fitness_center',   desc: 'State-of-the-art equipment and personalized coaching programs tailored to your unique physiology.' },
    { name: 'Yoga Pavilion',     icon: 'self_improvement', desc: 'An open-air timber space hosting daily sunrise Vinyasa and evening Yin yoga sessions.' }
  ];

  treatments = [
    {
      name: 'The Obsidian Journey', duration: '120 min', price: '$380', icon: 'spa',
      description: 'A complete sensory ritual featuring warm basalt stone massage, full-body volcanic scrub, and deep aromatherapy infusion.'
    },
    {
      name: 'Aegean Renewal', duration: '90 min', price: '$280', icon: 'waves',
      description: 'Inspired by the sea, this treatment uses magnesium-rich salts and algae wraps to revitalize skin texture and energy levels.'
    },
    {
      name: 'Alpine Deep Tissue', duration: '60 min', price: '$195', icon: 'back_hand',
      description: 'Focused pressure techniques utilizing mountain-herb oils to release chronic tension and improve joint mobility.'
    },
    {
      name: 'Gold Radiance Facial', duration: '75 min', price: '$240', icon: 'face',
      description: 'A brightening therapy using 24k gold leaf and collagen boosters to achieve an immediate luminous glow and youthful contours.'
    }
  ];
}
