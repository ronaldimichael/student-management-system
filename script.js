// 1. Object Literal
// const studentManager = {
//   students: [],
//   addStudent() {
//     let ronaldi = {
//       id: 123,
//       name: "Ronaldi Maekel Bang",
//       major: "Management",
//       semester: 7,
//       email: "ronaldimikel@gmail.com",
//     };
//     let bowo = {
//       id: 456,
//       name: "Prabowo Subianto",
//       major: "Management",
//       semester: 7,
//       email: "bijiSatu@gmail.com",
//     };
//     let jokowi = {
//       id: 789,
//       name: "Jokowi Dodo",
//       major: "Management",
//       semester: 7,
//       email: "jokowi@gmail.com",
//     };
//     console.log("Students has been added!");
//     return this.students.unshift(ronaldi, bowo, jokowi);
//   },
//   showStudents() {
//     return this.students;
//   },
//   findStudent(id) {
//     this.students.find((s) => s.id === id);
//   },
// };

function mahasiswaManager() {
  let studentManager = {
    mahasiswa: [],

    addStudent(name, email, major, semester) {
      let siswa = {
        studentID: Date.now() % 10000,
        name: name,
        email: email,
        major: major,
        semester: semester,
      };
      console.log("Student has Been Added");
      this.mahasiswa.push(siswa);
    },
    findStudent(id) {
      console.log(`Here is the Student with ID ${id}`);
      return this.mahasiswa.find((s) => s.studentID === id);
    },
    viewStudent() {
      this.mahasiswa.forEach((siswa) => {
        return console.log(
          `ID: ${siswa.studentID}\nName: ${siswa.name}\nEmail: ${siswa.email}\nMajor: ${siswa.major}\nSemester: ${siswa.semester}`,
        );
      });
    },
  };
  return studentManager;
}
const mhs1 = mahasiswaManager();
console.log(
  mhs1.addStudent("Ronaldi Bang", "ronaldimikel@gmail.com", "Management", 7),
);
console.log(
  mhs1.addStudent(
    "Sabarudin Soge",
    "sabarudinsoge@gmail.com",
    "Engineering",
    4,
  ),
);
console.log(
  mhs1.addStudent(
    "Ronaldi Bang",
    "ronaldimikel@gmail.com",
    "Computer Science",
    7,
  ),
);

console.log(
  mhs1.addStudent("Armec Bernado", "armecbernado@gmail.com", "Management", 4),
);

console.log(
  mhs1.addStudent(
    "Bayu Sentosa",
    "bayusentosa@gmail.com",
    "System Information",
    7,
  ),
);

console.log(
  mhs1.addStudent("Fauzan Arya", "fauzanarya@gmail.com", "Farmasi", 3),
);
