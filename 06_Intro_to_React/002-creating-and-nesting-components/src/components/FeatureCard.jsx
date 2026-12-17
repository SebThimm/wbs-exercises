const FeatureCard = ({ feature }) => (
  <div className="p-6 rounded-lg shadow bg-white">
    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
    <p className="text-gray-700">{feature.copy}</p>
  </div>
);

export default FeatureCard;
