const Avatar = ({ src, name }) => (
  <img
    src={src}
    alt={`${name}'s avatar`}
    className="w-32 h-32 rounded-full object-cover border-4 border-yellow-600"
  />
);

export default Avatar;
