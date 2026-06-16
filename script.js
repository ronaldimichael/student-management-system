// 1. Object Literal
// const studentManager = {
//   student: [],
//   addStudent() {
//     const studentName = "Ronaldi Maekel Bang";
//     const studentMajor = "Management";
//     const studentEmail = "ronaldimikel@gmail.com";
//     const studentGpa = 3.75;
//     const studentSemester = 8;
//     const studentID = 123;
//     this.student.unshift(
//       studentName,
//       studentMajor,
//       studentEmail,
//       studentGpa,
//       studentSemester,
//       studentID,
//     );
//     console.log("Student Added!");
//   },
//   showStudents() {
//     return this.student.join(" - ");
//   },
//   findStudent(id) {
//     return this.student.find((s) => this.student[5] === id);
//   },
// };

function systemMahasiswa() {
  let mahasiswa = {
    students: [],
    addStudents(name, email, major, semester, id) {
      this.name = name;
      this.email = email;
      this.major = major;
      this.semester = semester;
      this.id = id;
      this.students.unshift(name, email, major, semester, id);
      console.log("Student has been added!");
    },
    showStudents() {
      return this.students.join(" - ");
    },
    findStudents(id) {
      return this.students.find((s) => this.students[4] === id);
    },
  };
  return mahasiswa;
}

const mhs1 = systemMahasiswa();
const mhs2 = systemMahasiswa();
