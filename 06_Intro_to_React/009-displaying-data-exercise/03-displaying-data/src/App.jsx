import Student from './Student.jsx';

const studentData = {
  id: 1,
  firstName: 'Testy',
  lastName: 'McTest',
  age: 42,
  course: 'Web Development',
  city: 'Berlin',
  picture: 'https://randomuser.me/api/portraits/men/1.jpg',
};

const App = () => {
  return <div><Student student={studentData}/></div>;
};

export default App;
