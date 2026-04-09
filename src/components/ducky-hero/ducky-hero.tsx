import { Component, Host, h, Element } from '@stencil/core';
import { gsap } from 'gsap';

@Component({
  tag: 'ducky-hero',
  styleUrl: 'ducky-hero.css',
  shadow: true,
})
export class DuckyHero {
  @Element() el: HTMLElement;

  componentDidLoad() {
    const title = this.el.shadowRoot.querySelector('h2');
    const text = this.el.shadowRoot.querySelector('p');
    const button = this.el.shadowRoot.querySelector('button');

    gsap.from(title, { duration: 1, y: 50, opacity: 0, ease: 'power3.out' });
    gsap.from(text, { duration: 1, y: 50, opacity: 0, delay: 0.2, ease: 'power3.out' });
    gsap.from(button, { duration: 1, scale: 0.8, opacity: 0, delay: 0.5, ease: 'back.out(1.7)' });
  }

  render() {
    return (
      <Host>
        <section class="bg-orange-50 py-20 px-4 text-center">
          <div class="container mx-auto">
            <h2 class="text-6xl font-dongle font-bold text-brown-900 mb-4">Pure Mzansi Goodness</h2>
            <p class="text-xl font-montserrat text-brown-800 mb-8 max-w-2xl mx-auto">
              South Africa's smoothest, crunchiest, and most delicious peanut butter. Made with love for the local market.
            </p>
            <button class="bg-yellow-500 hover:bg-yellow-600 text-brown-900 font-bold py-3 px-10 rounded-full text-lg shadow-lg transition-transform transform hover:scale-105">
              Shop Now
            </button>
          </div>
        </section>
      </Host>
    );
  }
}
