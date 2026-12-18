import { user } from '../utils.js';
import Avatar from './Avatar.jsx';
import Stats from './Stats.jsx';
import Tag from './Tag.jsx';

/* -----------------------------------------
 * Presentational pieces
 * ---------------------------------------*/
const UserCard = ({ user }) => (
  <article className="max-w-md mx-auto p-6 bg-white rounded-lg shadow space-y-4">
    <div className="flex flex-col items-center space-y-3">
      <Avatar src={user.avatar} name={user.name} />
      <h2 className="text-2xl font-bold">{user.name}</h2>
      <p className="text-sm text-gray-500">{user.location}</p>
    </div>

    <p className="text-gray-800">{user.bio}</p>

    <div className="flex flex-wrap gap-2">
      {user.tags.map((tag) => (
        <Tag key={tag} label={tag} />
      ))}
    </div>

    <Stats followers={user.followers} following={user.following} />

    <button className="w-full py-2 bg-yellow-600 hover:bg-yellow-700 text-brown-900 font-semibold rounded">
      Follow
    </button>
  </article>
);

export default UserCard;
