import { appState } from '../utils.js';
import FeatureCard from './FeatureCard.jsx';

const FeatureList = () => (
  <section className="py-16 bg-gray-50">
    <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-3">
      {appState.features.map((f) => (
        <FeatureCard key={f.id} feature={f} />
      ))}
    </div>
  </section>
);

export default FeatureList;
