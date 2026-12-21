/* switch -------------------------------------------*/
const StatusBadge = ({ status }) => {
  let badge;
  switch (status) {
    case 'online':
      badge = (
        <span className="px-2 py-1 bg-green-600 text-white rounded">
          Online
        </span>
      );
      break;
    case 'maintenance':
      badge = (
        <span className="px-2 py-1 bg-yellow-500 text-white rounded">
          Maintenance
        </span>
      );
      break;
    case 'offline':
    default:
      badge = (
        <span className="px-2 py-1 bg-red-600 text-white rounded">Offline</span>
      );
  }
  return <div>{badge}</div>;
};

export default StatusBadge;
