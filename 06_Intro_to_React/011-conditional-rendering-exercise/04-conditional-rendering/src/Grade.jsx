
const getLetter = (gpa) => {
    if (gpa >= 97) return "A+";
    if (gpa >= 93) return "A";
    if (gpa >= 90) return "A-";
    if (gpa >= 87) return "B+";
    if (gpa >= 83) return "B";
    if (gpa >= 80) return "B-";
    if (gpa >= 77) return "C+";
    if (gpa >= 73) return "C";
    if (gpa >= 70) return "C-";
    if (gpa >= 67) return "D+";
    if (gpa >= 63) return "D";
    if (gpa >= 60) return "D-";
    else return "F";
};

const Grade = ({ gpa }) => {
    const letter = getLetter(gpa);
    const isLetterF = letter === "F";
    return (
        <p
            className="student-card__gpa"
            style={{ color: (isLetterF) ? "red" : "inherit"}}
        >
            {`Grade: ${letter}`}
        </p>
    )
};

export default Grade;