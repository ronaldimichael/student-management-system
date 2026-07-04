class StudentsManager {
  constructor() {
    this.studentList = [];
  }
  addStudent(name, email, major, semester) {
    let student = {
      name,
      email,
      major,
      semester,
      studentID: Math.ceil(Math.random() * 20000),
    };
    console.log(`${name} has been Added`);
    this.studentList.push(student);
  }
  viewStudent() {
    this.studentList.forEach((student, index) => {
      return console.log(
        `No. ${index + 1}\nName: ${student.name}\nEmail: ${student.email}\nMajor: ${student.major}\nSemester: ${student.semester}\nID: ${student.studentID}`,
      );
    });
  }
  findStudent(id) {
    return this.studentList.find((s) => s.studentID === id);
  }
}

const manager = new StudentsManager();
