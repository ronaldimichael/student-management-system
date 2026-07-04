# Student Manager (JavaScript)

A simple JavaScript project created to practice the fundamentals of Object-Oriented Programming (OOP) in JavaScript.

The main goal of this project is to strengthen my understanding of how JavaScript objects work, especially the concepts of **objects**, **classes**, **constructors**, **`this`**, **`new`**, and **prototypes**.

---

## Features

* Add a new student
* View all students
* Find a student by ID
* Store multiple students in an array

Each student contains:

* Name
* Email
* Major
* Semester
* Random Student ID

---

## Learning Objectives

This project was built to practice the following JavaScript concepts:

* Object
* Class
* Constructor
* `this` keyword
* `new` keyword
* Prototype & Prototype Chain
* Class Methods
* Array of Objects
* Object Creation

---

## Project Structure

```
StudentsManager
│
├── constructor()
│   └── Initializes an empty student list
│
├── addStudent(name, email, major, semester)
│   └── Creates a student object and stores it
│
├── viewStudent()
│   └── Displays all students
│
└── findStudent(id)
    └── Finds a student by ID
```

---

## Example Usage

```javascript
const manager = new StudentsManager();

manager.addStudent(
  "Michael",
  "michael@email.com",
  "Management",
  4
);

manager.addStudent(
  "John",
  "john@email.com",
  "Computer Science",
  2
);

manager.viewStudent();

console.log(manager.findStudent(12345));
```

---

## Concepts Practiced

### Object

Creating objects using object literals.

```javascript
const student = {
  name,
  email,
  major,
  semester,
  studentID,
};
```

### Class

Grouping related properties and methods.

```javascript
class StudentsManager {
  ...
}
```

### Constructor

Initializing data when a new object is created.

```javascript
constructor() {
  this.studentList = [];
}
```

### `this`

Accessing properties and methods that belong to the current instance.

```javascript
this.studentList.push(student);
```

### `new`

Creating a new instance of the class.

```javascript
const manager = new StudentsManager();
```

### Prototype

Although methods are written inside the class syntax, JavaScript stores them on the prototype.

```javascript
StudentsManager.prototype.addStudent;
StudentsManager.prototype.viewStudent;
StudentsManager.prototype.findStudent;
```

This allows every instance of `StudentsManager` to share the same methods, making memory usage more efficient.

---

## Current Methods

### `addStudent(name, email, major, semester)`

Creates a new student object and adds it to the student list.

### `viewStudent()`

Displays every student stored in the manager.

### `findStudent(id)`

Returns a student object whose ID matches the provided ID.

---

## Future Improvements

Some features I plan to implement while continuing to learn JavaScript:

* Remove a student
* Update student information
* Search by name
* Sort students
* Validate email format
* Prevent duplicate IDs
* Save data using Local Storage
* Build a browser interface with HTML & CSS
* Refactor by creating a separate `Student` class

---

## Why I Built This

I built this project as a hands-on exercise while learning JavaScript Object-Oriented Programming.

Rather than focusing on building a complete application, this project is intended to help me understand how JavaScript handles object creation, class instances, constructors, prototypes, and method sharing internally.

---

## License

This project is licensed under the MIT License and is intended for educational purposes.
