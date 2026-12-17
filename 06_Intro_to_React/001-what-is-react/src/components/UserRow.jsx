/* -----------------------------------------
 * Presentational components
 * ---------------------------------------*/
const UserRow = ({ user }) => {
  return (
    <li
      className={
        'flex items-center justify-between px-3 py-2 rounded ' +
        (user.online ? 'bg-green-100' : 'bg-red-100')
      }
    >
      <span className="font-medium">
        {user.online ? '🟢' : '🔴'} {user.name}
      </span>
    </li>
  );
};

export default UserRow;
