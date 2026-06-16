// 1. Object Literal
const studentManager = {
  students: [],
  addStudent() {
    let ronaldi = {
      id: 123,
      name: "Ronaldi Maekel Bang",
      major: "Management",
      semester: 7,
      email: "ronaldimikel@gmail.com",
    };
    let bowo = {
      id: 456,
      name: "Prabowo Subianto",
      major: "Management",
      semester: 7,
      email: "bijiSatu@gmail.com",
    };
    let jokowi = {
      id: 789,
      name: "Jokowi Dodo",
      major: "Management",
      semester: 7,
      email: "jokowi@gmail.com",
    };
    console.log("Students has been added!");
    return this.students.unshift(ronaldi, bowo, jokowi);
  },
  showStudents() {
    return this.students;
  },
  findStudent(id) {
    this.students.find((s) => s.id === id);
  },
};

// function systemMahasiswa() {
//   let mahasiswa = {
//     students: [],
//     addStudents(name, email, major, semester, id) {
//       this.name = name;
//       this.email = email;
//       this.major = major;
//       this.semester = semester;
//       this.id = id;
//       this.students.unshift(name, email, major, semester, id);
//       console.log("Student has been added!");
//     },
//     showStudents() {
//       return this.students.join(" - ");
//     },
//     findStudents(id) {
//       return this.students.find((s) => this.students[4] === id);
//     },
//   };
//   return mahasiswa;
// }

// const mhs1 = systemMahasiswa();
// const mhs2 = systemMahasiswa();
