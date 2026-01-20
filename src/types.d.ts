declare namespace JSX {
  interface IntrinsicElements {
    "model-viewer": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
      src?: string;
      poster?: string;
      alt?: string;
      autoplay?: boolean;
      "camera-controls"?: boolean;
      "auto-rotate"?: boolean;
      ar?: boolean;
      "ar-modes"?: string;
      exposure?: string | number;
      "environment-image"?: string;
      "shadow-intensity"?: string | number;
      "animation-name"?: string;
      "camera-orbit"?: string;
      "field-of-view"?: string;
    };
  }
}
