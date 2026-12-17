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
