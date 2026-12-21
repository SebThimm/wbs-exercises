import StudentCard from "./StudentCard";

const StudentGrid = ({ students }) => {
    return (
        <section className="student-grid">
            {students.map((s) => (
                <StudentCard key={s.id} student={s} />
            ))}
        </section>
    );
};

export default StudentGrid;