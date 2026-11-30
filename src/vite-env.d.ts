/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_HOLD_AND_ROTATE_THE_GLOBE?: string;
  readonly VITE_hold_and_rotate_the_globe?: string;
}

// Extend Window interface to include Visual Viewport API
declare global {
  interface Window {
    visualViewport?: VisualViewport;
  }
}

interface VisualViewport extends EventTarget {
  readonly offsetLeft: number;
  readonly offsetTop: number;
  readonly pageLeft: number;
  readonly pageTop: number;
  readonly width: number;
  readonly height: number;
  readonly scale: number;
}
