import UserRow from './UserRow.jsx';

const UserList = ({ users }) => {
  return (
    <>
      <h2 className="text-lg font-semibold mb-2">
        Team status ({users.filter((u) => u.online).length}/{users.length}{' '}
        online)
      </h2>
      <ul className="space-y-2">
        {users.map((user) => (
          <UserRow key={user.id} user={user} />
        ))}
      </ul>
    </>
  );
};

export default UserList;
