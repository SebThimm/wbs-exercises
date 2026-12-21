import Student from "./Student";

const studentData = {
  id: 377,
  firstName: 'Testy',
  lastName: 'McNasty',
  age: 27,
  course: 'Web Development',
  city: 'Templin',
  picture: 'https://randomuser.me/api/portraits/men/42.jpg',
  gpa: 50,
  graduate: false,
};

const App = () => {
  return <div><Student student={studentData}/></div>;
};

export default App;
