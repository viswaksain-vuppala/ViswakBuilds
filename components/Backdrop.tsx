'use client';

import dynamic from 'next/dynamic';
import { Component } from 'react';

const ParticleField = dynamic(() => import('./ParticleField'), { ssr: false });

// The CSS star field remains visible until the first WebGL frame, including
// when the browser cannot create a context or the async chunk fails to load.
export default class Backdrop extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return (
      <div className="star-field pointer-events-none absolute inset-0" aria-hidden="true">
        {!this.state.failed && <ParticleField />}
      </div>
    );
  }
}
