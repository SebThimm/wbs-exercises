const Stats = ({ followers, following }) => (
  <p className="text-gray-700">
    <strong>{followers}</strong> followers · <strong>{following}</strong>{' '}
    following
  </p>
);

export default Stats;
