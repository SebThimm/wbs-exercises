import Grade from "./Grade";

const StudentCard = ({ student }) => {
  return (
    <div className="student-card">
        <div className="student-card__header">
            <p className="student-card__name">{`${student.firstName} ${student.lastName}`}</p>
            <p className="student-card__id">{`#${student.id}`}</p>
        </div>
        <img className="student-card__picture" src={student.picture} alt={`${student.firstName} ${student.lastName}`}/>
        <p className="student-card__city">{`Lives in ${student.city}`}</p>
        <p className="student-card__age">{`${student.age} years old`}</p>
        <p className="student-card__course">{`Course: ${student.course}`}</p>
        <p className="student-card__status">{student.graduate ? "Graduate" : "Not graduated"}</p>
        <Grade gpa={student.gpa}/>
    </div>
  );
};

export default StudentCard;
