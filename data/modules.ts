import React from 'react';

// The text content for modules is now fetched from the Supabase database.
// This file now provides only the static assets (icons) for each module,
// which are then merged with the data from the database.
export const moduleIcons: { [key: number]: React.ReactNode } = {
  1: (
    // Clock Icon
    React.createElement('svg', {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-12 w-12",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor"
    }, React.createElement('path', {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: 2,
      d: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
    }))
  ),
  2: (
    // Book/Journal Icon
    React.createElement('svg', {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-12 w-12",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor"
    }, React.createElement('path', {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: 2,
      d: "M12 6.253v11.494m-9-5.747h18" // Simplified cross for a journal
    }))
  ),
  3: (
    // Rosary/Mysteries Icon
    React.createElement('svg', {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-12 w-12",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor"
    }, React.createElement('path', {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: 2,
      d: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-12v4m-2-2h4m5 4v4m-2-2h4M5 3l14 18"
    }))
  ),
  4: (
    // Music/Audio Icon
    React.createElement('svg', {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-12 w-12",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor"
    }, React.createElement('path', {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: 2,
      d: "M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-13c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 6l12-3"
    }))
  ),
  5: (
    // Cross/Novena Icon
    React.createElement('svg', {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-12 w-12",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor"
    }, React.createElement('path', {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: 2,
      d: "M12 6v12m-6-6h12"
    }))
  ),
};