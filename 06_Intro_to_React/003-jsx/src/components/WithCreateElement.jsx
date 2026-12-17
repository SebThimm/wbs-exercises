import React from 'react';

/* 2. Verbose createElement ------------------------ */
const WithCreateElement = () =>
  React.createElement(
    'section',
    { className: 'rounded-lg p-6 bg-gray-100 shadow space-y-4' },
    React.createElement(
      'h2',
      { className: 'text-xl font-semibold text-gray-800' },
      'Hello there! 👋',
    ),
    React.createElement(
      'button',
      {
        className: 'px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-800',
        onClick: () => console.log('clicked from createElement'),
      },
      'Click me (createElement)',
    ),
  );

export default WithCreateElement;
