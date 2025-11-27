declare namespace JSX {
  interface IntrinsicElements {
    // allow any intrinsic element with any props to avoid TS errors before deps are installed
    [elemName: string]: any;
  }
}

declare module 'react/jsx-runtime' {
  export function jsx(type: any, props?: any, key?: any): any;
  export function jsxs(type: any, props?: any, key?: any): any;
  export function jsxDEV(type: any, props?: any, key?: any): any;
}
