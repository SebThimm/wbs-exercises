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
