import React from 'react';

// Define um tipo para as propriedades do SVG para melhor integração com TypeScript
type IconProps = React.SVGProps<SVGSVGElement>;

export const PlayIcon = (props: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" {...props}>
    <path fill="currentColor" d="M7 6v12l10-6z"></path>
  </svg>
);

export const PauseIcon = (props: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" {...props}>
    <path fill="currentColor" d="M8 7h3v10H8zm5 0h3v10h-3z"></path>
  </svg>
);

export const NextIcon = (props: IconProps) => (
  <svg width="1em" height="1em" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
    <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10s10-4.486 10-10S17.514 2 12 2zm4 14h-2v-4l-6 4V8l6 4V8h2v8z" fill="currentColor"></path>
  </svg>
);

export const PreviousIcon = (props: IconProps) => (
  <svg width="1em" height="1em" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
    <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10c5.515 0 10-4.486 10-10S17.515 2 12 2zm4 14l-6-4v4H8V8h2v4l6-4v8z" fill="currentColor"></path>
  </svg>
);
