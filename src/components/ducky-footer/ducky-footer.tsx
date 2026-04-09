import { Component, Host, h } from '@stencil/core';

@Component({
  tag: 'ducky-footer',
  styleUrl: 'ducky-footer.css',
  shadow: true,
})
export class DuckyFooter {
  render() {
    return (
      <Host>
        <footer class="bg-brown-900 text-white py-12">
          <div class="container mx-auto px-4 text-center">
            <h4 class="text-3xl font-dongle font-bold mb-4">DUCKY</h4>
            <p class="font-montserrat mb-6">Proudly South African Peanut Butter</p>
            <div class="flex justify-center space-x-4 mb-8">
              <span class="text-sm">© {new Date().getFullYear()} Ducky PTY LTD.</span>
            </div>
            <p class="text-xs text-orange-200">Handcrafted for the best peanut butter lovers.</p>
          </div>
        </footer>
      </Host>
    );
  }
}
