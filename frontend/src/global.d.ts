// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { BackendBridge } from './lib/backend';
import type { DetailedHTMLProps, HTMLAttributes } from 'react';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      webview: DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string;
        partition?: string;
        title?: string;
      };
    }
  }
}

declare global {
  interface Window {
    aStock?: BackendBridge;
  }
}

export {};
