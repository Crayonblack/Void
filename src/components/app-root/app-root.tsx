import { Component, h } from '@stencil/core';

@Component({
  tag: 'app-root',
  styleUrl: 'app-root.css',
  shadow: true,
})
export class AppRoot {
  render() {
    return (
      <div class="ducky-app">
        <ducky-header></ducky-header>
        <main>
          <ducky-hero></ducky-hero>
          <ducky-products></ducky-products>
        </main>
        <ducky-footer></ducky-footer>
      </div>
    );
  }
}
