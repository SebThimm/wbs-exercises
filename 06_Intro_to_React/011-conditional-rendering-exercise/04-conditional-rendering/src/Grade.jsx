// TODO 3a: Write a component `Grade` that receives a `gpa` prop (destructure it!)

// TODO 3b: Work out the letter grade from the gpa.
//   Hint: check from the TOP down (>= 97, then >= 93, ...).
//   Then you only ever need ONE comparison per grade, and the first match wins.
//   An if / else if chain or a small helper function both work.

// TODO 3c: Return a <p> that shows the letter.
//   If the letter is "F", the text should be red.
//   Hint: the `style` prop takes an object, and the value can be a ternary.

// TODO 3d: Don't forget to export it.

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