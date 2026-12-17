# ![📚](https://s.w.org/images/core/emoji/17.0.2/svg/1f4da.svg) JSX

JSX (JavaScript XML) is a **syntax extension** that lets you embed HTML-like tags directly inside JavaScript. Browsers can’t read JSX, but your build tool **transpiles** it into plain JavaScript before it ever reaches production code.

```html
<h2>Hello!</h2>
```

becomes

```javascript
React.createElement('h2', null, 'Hello!');
```

a simple function call that React understands.

### Why bother? Three practical wins

|JSX|Plain createElement|
|---|---|
|**Readable**: markup looks like the resulting HTML.|Verbose nest-after-nest calls.|
|**Declarative**: easier to see structure at a glance.|Structure buried in function arguments.|
|**DX super-powers**: syntax highlighting, linting, TS types for props.|Harder to scan, autocomplete is limited.|

In the snippet you can visually compare a tidy 6-line JSX component with its 16–line `createElement` twin.

### JSX ≠ HTML

JSX has a similar syntax to HTML, but there are some important differences. In JSX, you can use native HTML elements, such as `div`, `main`, `p`, etc., but you can also nest other JSX components. This is why components must start with a capital letter - it's how the compiler can tell you are using a JSX component rather than an HTML element.

Remember, JSX still follows JavaScript rules:

- Use `className` instead of `class`.
- Wrap adjacent elements in a parent [Fragment](https://react.dev/reference/react/Fragment) (`<>...</>`).
- Embed expressions with curly braces `{}`.
- Closing (including self closing) tags must include the `/`.

#### App.jsx
```JavaScript
import WithCreateElement from './components/WithCreateElement.jsx';
import WithJSX from './components/WithJSX.jsx';

/* Root component to showcase both versions -------- */
const App = () => (
  <main className="p-8 space-y-8 font-sans">
    <h1 className="text-2xl font-bold text-center mb-4">
      JSX vs React.createElement
    </h1>

    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <p className="mb-2 font-medium text-pink-600">✅ With JSX</p>
        <WithJSX />
      </div>

      <div>
        <p className="mb-2 font-medium text-gray-600">🔧 Without JSX</p>
        <WithCreateElement />
      </div>
    </div>
  </main>
);

export default App;
```

#### WithJSX.jsx
```JavaScript
/* -------------------------------------------------
 * Two equivalent components:
 *   1. Written with JSX (concise, readable)
 *   2. Written with plain React.createElement calls
 * ------------------------------------------------*/

/* 1. Friendly, declarative JSX -------------------- */
const WithJSX = () => (
  <section className="rounded-lg p-6 bg-white shadow space-y-4">
    <h2 className="text-xl font-semibold text-pink-700">Hello there! 👋</h2>
    <button
      className="px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700"
      onClick={() => console.log('clicked from JSX')}
    >
      Click me (JSX)
    </button>
  </section>
);

export default WithJSX;
```

#### WithCreateElement.jsx
```JavaScript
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

```