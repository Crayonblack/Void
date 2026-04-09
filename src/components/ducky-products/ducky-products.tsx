import { Component, Host, h, Element } from '@stencil/core';
import { gsap } from 'gsap';

@Component({
  tag: 'ducky-products',
  styleUrl: 'ducky-products.css',
  shadow: true,
})
export class DuckyProducts {
  @Element() el: HTMLElement;

  componentDidLoad() {
    const cards = this.el.shadowRoot.querySelectorAll('.product-card');
    gsap.from(cards, {
      duration: 0.8,
      y: 100,
      opacity: 0,
      stagger: 0.2,
      ease: 'power2.out',
      delay: 0.8
    });
  }

  render() {
    const products = [
      { name: 'Smooth Operator', description: 'Silky smooth perfection.', price: 'R 45.00' },
      { name: 'Crunch Time', description: 'Packed with crunchy bits.', price: 'R 45.00' },
      { name: 'Honey Infused', description: 'Sweetened with local honey.', price: 'R 55.00' },
    ];

    return (
      <Host>
        <section class="py-16 bg-white">
          <div class="container mx-auto px-4">
            <h3 class="text-4xl font-dongle font-bold text-center text-brown-900 mb-12">Our Range</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
              {products.map(product => (
                <div class="product-card bg-orange-50 p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-orange-100">
                  <div class="w-full h-48 bg-yellow-200 rounded-lg mb-6 flex items-center justify-center">
                    <span class="text-brown-900 font-bold font-dongle text-2xl">[JAR IMAGE]</span>
                  </div>
                  <h4 class="text-2xl font-bold text-brown-900 mb-2 font-montserrat">{product.name}</h4>
                  <p class="text-brown-800 mb-4 font-montserrat">{product.description}</p>
                  <p class="text-xl font-bold text-yellow-600 font-roboto-mono">{product.price}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Host>
    );
  }
}
