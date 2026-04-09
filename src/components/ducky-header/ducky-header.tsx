import { Component, Host, h } from '@stencil/core';

@Component({
  tag: 'ducky-header',
  styleUrl: 'ducky-header.css',
  shadow: true,
})
export class DuckyHeader {
  render() {
    return (
      <Host>
        <header class="bg-yellow-400 p-4 shadow-md">
          <div class="container mx-auto flex justify-between items-center">
            <h1 class="text-3xl font-bold text-brown-900 font-dongle">DUCKY</h1>
            <nav>
              <ul class="flex space-x-6 font-montserrat font-semibold text-brown-800">
                <li><a href="#" class="hover:text-white transition-colors">Home</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Products</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Our Story</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </nav>
          </div>
        </header>
      </Host>
    );
  }
}
